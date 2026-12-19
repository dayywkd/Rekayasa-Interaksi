<?php
require_once dirname(__DIR__) . '/config/database.php';

function prdGetState(PDO $pdo): array
{
    $row = $pdo->query('SELECT * FROM user_state WHERE id = 1')->fetch();
    $row['completed_list'] = array_values(array_filter(explode(',', (string) $row['completed_lessons'])));
    $row['replaced_list'] = array_values(array_filter(explode(',', (string) $row['replaced_question_ids'])));
    return $row;
}

function prdStartLesson(PDO $pdo, int $unitId, int $lessonId): void
{
    $stmt = $pdo->prepare('UPDATE user_state SET active_unit_id = ?, active_lesson_id = ?, active_q_index = 0, active_correct_count = 0, active_attempts_count = 0, replaced_question_ids = ? WHERE id = 1');
    $stmt->execute([$unitId, $lessonId, '']);
}

function prdRecordAnswer(PDO $pdo, array $question, int $chosenIdx, string $unitTitle): array
{
    $state = prdGetState($pdo);
    $replaced = in_array((string) $question['id'], $state['replaced_list'], true);
    $options = json_decode($replaced ? $question['fallback_options_json'] : $question['options_json'], true);
    $correctIdx = (int) ($replaced ? $question['fallback_correct_index'] : $question['correct_index']);
    $explanation = (string) ($replaced ? $question['fallback_explanation'] : $question['explanation']);
    $prompt = (string) ($replaced ? $question['fallback_prompt'] : $question['prompt']);

    $isCorrect = ($chosenIdx === $correctIdx);
    $nextAttempts = (int) $state['active_attempts_count'] + 1;
    $nextCorrect = (int) $state['active_correct_count'] + ($isCorrect ? 1 : 0);
    $nextBattery = $isCorrect ? (int) $state['battery'] : max(0, (int) $state['battery'] - 1);
    $nextCache = (int) $state['cache_mb'] + 3;
    if ($nextCache > 100) {
        $nextCache = 8;
    }

    $upd = $pdo->prepare('UPDATE user_state SET battery = ?, cache_mb = ?, active_attempts_count = ?, active_correct_count = ? WHERE id = 1');
    $upd->execute([$nextBattery, $nextCache, $nextAttempts, $nextCorrect]);

    if (!$isCorrect) {
        $ins = $pdo->prepare('INSERT INTO mistakes (unit_title, prompt, chosen_answer, correct_answer, explanation, created_at) VALUES (?, ?, ?, ?, ?, ?)');
        $ins->execute([
            $unitTitle,
            $prompt,
            $options[$chosenIdx] ?? '-',
            $options[$correctIdx] ?? '-',
            $explanation,
            date('Y-m-d H:i:s'),
        ]);
    }

    return [
        'correct' => $isCorrect,
        'explanation' => $explanation,
        'correct_answer' => $options[$correctIdx] ?? '-',
        'battery' => $nextBattery,
    ];
}

function prdReplaceAudioQuestion(PDO $pdo, int $questionId): void
{
    $state = prdGetState($pdo);
    $list = $state['replaced_list'];
    if (!in_array((string) $questionId, $list, true)) {
        $list[] = (string) $questionId;
    }
    $stmt = $pdo->prepare('UPDATE user_state SET replaced_question_ids = ? WHERE id = 1');
    $stmt->execute([implode(',', $list)]);
}

function prdAdvanceOrFinish(PDO $pdo, int $totalQuestions, int $xpReward): string
{
    $state = prdGetState($pdo);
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
    $stmt = $pdo->prepare('UPDATE user_state SET xp = xp + ?, daily_xp = daily_xp + ?, streak_days = ?, completed_lessons = ?, promo_dismissed = 0 WHERE id = 1');
    $stmt->execute([$xpReward, $xpReward, $nextStreak, implode(',', $completed)]);
    return 'summary';
}

function prdCompleteRefill(PDO $pdo): int
{
    $state = prdGetState($pdo);
    $nextBattery = min((int) $state['max_battery'], (int) $state['battery'] + 2);
    $pdo->prepare('UPDATE user_state SET battery = ? WHERE id = 1')->execute([$nextBattery]);
    return $nextBattery;
}

function prdActivatePause(PDO $pdo, int $days, string $reason): string
{
    $days = max(1, min(3, $days));
    $until = date('Y-m-d', strtotime("+{$days} days"));
    $pdo->prepare('UPDATE user_state SET streak_paused = 1, pause_days = ?, pause_reason = ?, pause_until = ? WHERE id = 1')
        ->execute([$days, $reason, $until]);
    $pdo->prepare('INSERT INTO streak_pauses (days, reason, pause_until, created_at) VALUES (?, ?, ?, ?)')
        ->execute([$days, $reason, $until, date('Y-m-d H:i:s')]);
    return $until;
}

function prdDeactivatePause(PDO $pdo): void
{
    $pdo->exec('UPDATE user_state SET streak_paused = 0, pause_until = NULL WHERE id = 1');
}

function prdCleanCache(PDO $pdo): void
{
    $pdo->exec('UPDATE user_state SET cache_mb = 4 WHERE id = 1');
}

function prdResetAll(PDO $pdo): void
{
    $pdo->exec('DELETE FROM mistakes');
    $pdo->prepare('UPDATE user_state SET xp = 240, daily_xp = 15, streak_days = 124, battery = 2, streak_paused = 0, pause_days = 2, pause_reason = ?, pause_until = NULL, cache_mb = 28, promo_dismissed = 0, completed_lessons = ?, active_unit_id = NULL, active_lesson_id = NULL, active_q_index = 0, active_correct_count = 0, active_attempts_count = 0, replaced_question_ids = ? WHERE id = 1')
        ->execute(['Sedang sakit / pemulihan kesehatan', '1,2', '']);
}

function prdEsc(string $text): string
{
    return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
}
