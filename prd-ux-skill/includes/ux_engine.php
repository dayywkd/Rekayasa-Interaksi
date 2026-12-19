<?php
require_once dirname(__DIR__) . '/config/database.php';

function uxGetState(PDO $pdo): array
{
    $row = $pdo->query('SELECT * FROM user_state WHERE id = 1')->fetch();
    $row['completed_list'] = array_values(array_filter(explode(',', (string) $row['completed_lessons'])));
    $row['replaced_list'] = array_values(array_filter(explode(',', (string) $row['replaced_question_ids'])));
    $row['active_mistakes_count'] = (int) $pdo->query('SELECT COUNT(*) FROM mistakes WHERE mastered = 0')->fetchColumn();
    return $row;
}

function uxStartLesson(PDO $pdo, int $unitId, int $lessonId): void
{
    $stmt = $pdo->prepare('UPDATE user_state SET active_unit_id = ?, active_lesson_id = ?, active_q_index = 0, active_correct_count = 0, active_attempts_count = 0, active_mistakes_session = 0, replaced_question_ids = ? WHERE id = 1');
    $stmt->execute([$unitId, $lessonId, '']);
}

function uxApplyCacheDelta(PDO $pdo, int $currentMb, int $deltaMb): array
{
    $next = $currentMb + $deltaMb;
    $cleanedAt = null;
    if ($next > 100) {
        $next = 8;
        $cleanedAt = date('Y-m-d H:i:s');
    }
    return ['cache_mb' => $next, 'cleaned_at' => $cleanedAt];
}

function uxRecordAnswer(PDO $pdo, array $question, int $chosenIdx, int $unitId, string $unitTitle): array
{
    $state = uxGetState($pdo);
    $replaced = in_array((string) $question['id'], $state['replaced_list'], true);
    $options = json_decode($replaced ? $question['fallback_options_json'] : $question['options_json'], true);
    $correctIdx = (int) ($replaced ? $question['fallback_correct_index'] : $question['correct_index']);
    $explanation = (string) ($replaced ? $question['fallback_explanation'] : $question['explanation']);
    $prompt = (string) ($replaced ? $question['fallback_prompt'] : $question['prompt']);

    $isCorrect = ($chosenIdx === $correctIdx);
    $nextAttempts = (int) $state['active_attempts_count'] + 1;
    $nextCorrect = (int) $state['active_correct_count'] + ($isCorrect ? 1 : 0);
    $nextMistakesSession = (int) $state['active_mistakes_session'] + ($isCorrect ? 0 : 1);
    $nextBattery = $isCorrect ? (int) $state['battery'] : max(0, (int) $state['battery'] - 1);
    $cacheInfo = uxApplyCacheDelta($pdo, (int) $state['cache_mb'], 3);

    $upd = $pdo->prepare('UPDATE user_state SET battery = ?, cache_mb = ?, last_cache_cleanup_at = COALESCE(?, last_cache_cleanup_at), active_attempts_count = ?, active_correct_count = ?, active_mistakes_session = ? WHERE id = 1');
    $upd->execute([$nextBattery, $cacheInfo['cache_mb'], $cacheInfo['cleaned_at'], $nextAttempts, $nextCorrect, $nextMistakesSession]);

    if (!$isCorrect) {
        $chosenText = $options[$chosenIdx] ?? '-';
        $correctText = $options[$correctIdx] ?? '-';
        $dup = $pdo->prepare('SELECT id FROM mistakes WHERE unit_id = ? AND prompt = ?');
        $dup->execute([$unitId, $prompt]);
        $existingId = $dup->fetchColumn();
        if ($existingId) {
            $pdo->prepare('UPDATE mistakes SET chosen_answer = ?, mastered = 0 WHERE id = ?')->execute([$chosenText, $existingId]);
        } else {
            $pdo->prepare('INSERT INTO mistakes (unit_id, unit_title, prompt, chosen_answer, correct_answer, explanation, mastered, created_at) VALUES (?, ?, ?, ?, ?, ?, 0, ?)')
                ->execute([$unitId, $unitTitle, $prompt, $chosenText, $correctText, $explanation, date('Y-m-d H:i:s')]);
        }
    }

    return [
        'correct' => $isCorrect,
        'explanation' => $explanation,
        'correct_answer' => $options[$correctIdx] ?? '-',
        'battery' => $nextBattery,
    ];
}

function uxReplaceAudioQuestion(PDO $pdo, int $questionId): void
{
    $state = uxGetState($pdo);
    $list = $state['replaced_list'];
    if (!in_array((string) $questionId, $list, true)) {
        $list[] = (string) $questionId;
    }
    $pdo->prepare('UPDATE user_state SET replaced_question_ids = ? WHERE id = 1')->execute([implode(',', $list)]);
}

function uxAdvanceOrFinish(PDO $pdo, int $totalQuestions, int $xpReward): string
{
    $state = uxGetState($pdo);
    $nextIndex = (int) $state['active_q_index'] + 1;
    if ($nextIndex < $totalQuestions) {
        $pdo->prepare('UPDATE user_state SET active_q_index = ? WHERE id = 1')->execute([$nextIndex]);
        return 'next';
    }

    $completed = $state['completed_list'];
    $lessonId = (string) $state['active_lesson_id'];
    $alreadyDone = in_array($lessonId, $completed, true);
    if (!$alreadyDone && $lessonId !== '') {
        $completed[] = $lessonId;
    }
    $nextStreak = $alreadyDone ? (int) $state['streak_days'] : (int) $state['streak_days'] + 1;
    $cacheInfo = uxApplyCacheDelta($pdo, (int) $state['cache_mb'], 4);
    $pdo->prepare('UPDATE user_state SET xp = xp + ?, daily_xp = daily_xp + ?, streak_days = ?, completed_lessons = ?, cache_mb = ?, last_cache_cleanup_at = COALESCE(?, last_cache_cleanup_at), promo_dismissed = 0 WHERE id = 1')
        ->execute([$xpReward, $xpReward, $nextStreak, implode(',', $completed), $cacheInfo['cache_mb'], $cacheInfo['cleaned_at']]);
    return 'summary';
}

function uxCompleteRefill(PDO $pdo): int
{
    $state = uxGetState($pdo);
    $nextBattery = min((int) $state['max_battery'], (int) $state['battery'] + 2);
    $pdo->prepare('UPDATE user_state SET battery = ? WHERE id = 1')->execute([$nextBattery]);
    return $nextBattery;
}

function uxToggleMistakeMastered(PDO $pdo, int $mistakeId): void
{
    $pdo->prepare('UPDATE mistakes SET mastered = CASE WHEN mastered = 1 THEN 0 ELSE 1 END WHERE id = ?')->execute([$mistakeId]);
}

function uxClearMistakes(PDO $pdo): void
{
    $pdo->exec('DELETE FROM mistakes');
}

function uxActivatePause(PDO $pdo, int $days, string $reason): string
{
    $days = max(1, min(3, $days));
    $until = date('Y-m-d', strtotime("+{$days} days"));
    $pdo->prepare('UPDATE user_state SET streak_paused = 1, pause_days = ?, pause_reason = ?, pause_until = ? WHERE id = 1')
        ->execute([$days, $reason, $until]);
    $pdo->prepare('INSERT INTO streak_pauses (days, reason, pause_until, created_at) VALUES (?, ?, ?, ?)')
        ->execute([$days, $reason, $until, date('Y-m-d H:i:s')]);
    return $until;
}

function uxDeactivatePause(PDO $pdo): void
{
    $pdo->exec('UPDATE user_state SET streak_paused = 0, pause_until = NULL WHERE id = 1');
}

function uxCleanCacheNow(PDO $pdo): void
{
    $pdo->prepare('UPDATE user_state SET cache_mb = 4, last_cache_cleanup_at = ? WHERE id = 1')->execute([date('Y-m-d H:i:s')]);
}

function uxSimulateCacheSpike(PDO $pdo): array
{
    $cacheInfo = uxApplyCacheDelta($pdo, 96, 12);
    $pdo->prepare('UPDATE user_state SET cache_mb = ?, last_cache_cleanup_at = COALESCE(?, last_cache_cleanup_at) WHERE id = 1')
        ->execute([$cacheInfo['cache_mb'], $cacheInfo['cleaned_at']]);
    return $cacheInfo;
}

function uxToggleSound(PDO $pdo): bool
{
    $cur = (int) $pdo->query('SELECT sound_enabled FROM user_state WHERE id = 1')->fetchColumn();
    $next = $cur ? 0 : 1;
    $pdo->prepare('UPDATE user_state SET sound_enabled = ? WHERE id = 1')->execute([$next]);
    return $next === 1;
}

function uxResetAll(PDO $pdo): void
{
    $pdo->exec('DELETE FROM mistakes');
    $pdo->prepare('UPDATE user_state SET xp = 240, daily_xp = 15, streak_days = 124, battery = 2, streak_paused = 0, pause_days = 2, pause_reason = ?, pause_until = NULL, cache_mb = 28, last_cache_cleanup_at = NULL, sound_enabled = 1, promo_dismissed = 0, completed_lessons = ?, active_unit_id = NULL, active_lesson_id = NULL, active_q_index = 0, active_correct_count = 0, active_attempts_count = 0, active_mistakes_session = 0, replaced_question_ids = ? WHERE id = 1')
        ->execute(['Sedang sakit / pemulihan kesehatan', '1,2,3', '']);
}

function uxEsc(string $text): string
{
    return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
}
