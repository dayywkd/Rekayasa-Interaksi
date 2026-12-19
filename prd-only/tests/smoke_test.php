<?php
putenv('DB_DRIVER=sqlite');
putenv('SQLITE_PATH=' . sys_get_temp_dir() . '/duofree_prd_only_test_' . getmypid() . '.sqlite');

require_once dirname(__DIR__) . '/includes/prd_store.php';

$pdo = getPrdDb();
prdResetAll($pdo);

// 1. Cek initial state sesuai PRD
$s = prdGetState($pdo);
assert((int) $s['battery'] === 2, 'Initial battery must be 2');
assert((int) $s['streak_days'] === 124, 'Initial streak must be 124');

// 2. Uji UX-02 & UX-01: jawaban salah mengurangi energi & mencatat ke tabel mistakes
prdStartLesson($pdo, 2, 3);
$q1 = $pdo->query('SELECT * FROM questions WHERE id = 1')->fetch();
$res1 = prdRecordAnswer($pdo, $q1, 1, 'Simple Present Tense'); // salah
assert($res1['correct'] === false && (int) $res1['battery'] === 1, 'Wrong answer reduces battery');

// 3. Uji UX-05: ganti soal audio tidak memotong baterai
prdReplaceAudioQuestion($pdo, 2);
$s2 = prdGetState($pdo);
assert((int) $s2['battery'] === 1, 'Audio fallback keeps battery intact');
assert(in_array('2', $s2['replaced_list'], true), 'Question 2 marked replaced');

// 4. Uji UX-01: pemulihan energi +2
$newBattery = prdCompleteRefill($pdo);
assert($newBattery === 3, 'Refill adds +2 battery');

// 5. Uji UX-03: aktifkan jeda streak tanpa reset angka
$until = prdActivatePause($pdo, 2, 'Sedang sakit / pemulihan kesehatan');
$s3 = prdGetState($pdo);
assert((int) $s3['streak_paused'] === 1 && (int) $s3['streak_days'] === 124 && $until !== '', 'Streak paused cleanly');

@unlink(getenv('SQLITE_PATH'));
echo "PRD_ONLY_SMOKE_TESTS_PASSED\n";
