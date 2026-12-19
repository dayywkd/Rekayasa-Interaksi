<?php
putenv('DB_DRIVER=sqlite');
putenv('SQLITE_PATH=' . sys_get_temp_dir() . '/duofree_ux_skill_test_' . getmypid() . '.sqlite');

require_once dirname(__DIR__) . '/includes/ux_engine.php';

$pdo = getUxDb();
uxResetAll($pdo);

// US-01: Deplete battery mid-lesson -> Refill +2 -> Exact question index preserved
uxStartLesson($pdo, 2, 4);
$q1 = $pdo->query('SELECT * FROM questions WHERE id = 1')->fetch();
$q3 = $pdo->query('SELECT * FROM questions WHERE id = 3')->fetch();

uxRecordAnswer($pdo, $q1, 1, 2, 'Simple Present Tense'); // salah -> battery 1
$pdo->exec('UPDATE user_state SET active_q_index = 2 WHERE id = 1'); // pindah ke soal ke-3
$resWrong = uxRecordAnswer($pdo, $q3, 0, 2, 'Simple Present Tense'); // salah -> battery 0
assert((int) $resWrong['battery'] === 0, 'US-01: Battery reaches 0');

$afterRefill = uxCompleteRefill($pdo);
$s1 = uxGetState($pdo);
assert($afterRefill === 2 && (int) $s1['active_q_index'] === 2, 'US-01: Refill +2 preserves exact q_index=2');

// US-02: Mistakes active count matches unmastered records and updates on toggle
assert((int) $s1['active_mistakes_count'] === 2, 'US-02: Two active mistakes recorded');
$firstMistakeId = (int) $pdo->query('SELECT id FROM mistakes ORDER BY id ASC LIMIT 1')->fetchColumn();
uxToggleMistakeMastered($pdo, $firstMistakeId);
$s2 = uxGetState($pdo);
assert((int) $s2['active_mistakes_count'] === 1, 'WS13 Fix: Active count syncs when 1 mistake is mastered');

// US-03: Streak Pause 3 days without resetting streak count
$until = uxActivatePause($pdo, 3, 'Ujian / tugas mendadak');
$s3 = uxGetState($pdo);
assert((int) $s3['streak_paused'] === 1 && (int) $s3['streak_days'] === 124 && $until !== '', 'US-03: Pause freezes streak intact');

// US-05: 1-click Audio fallback does not decrease battery & cache > 100 MB auto-cleans
$batBefore = (int) $s3['battery'];
uxReplaceAudioQuestion($pdo, 2);
$cacheRes = uxSimulateCacheSpike($pdo);
$s4 = uxGetState($pdo);
assert((int) $s4['battery'] === $batBefore, 'US-05: Audio fallback keeps battery intact');
assert(in_array('2', $s4['replaced_list'], true), 'US-05: Question 2 switched to text');
assert((int) $cacheRes['cache_mb'] <= 10 && !empty($s4['last_cache_cleanup_at']), 'US-05: Auto-clean below 100 MB');

// Worksheet 13 Regresi: Zero developer jargon in seeded lessons/questions
$bad = $pdo->query("SELECT COUNT(*) FROM lessons WHERE subtitle LIKE '%PRD%' OR subtitle LIKE '%WS 12%' OR subtitle LIKE '%UX-0%'")->fetchColumn();
assert((int) $bad === 0, 'WS13 Fix: Zero PRD/WS12 jargon in lessons table');

@unlink(getenv('SQLITE_PATH'));
echo "PRD_UX_SKILL_ACCEPTANCE_TESTS_PASSED\n";
