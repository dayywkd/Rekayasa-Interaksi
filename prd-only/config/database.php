<?php
/**
 * Koneksi Database PDO untuk Project PRD Only.
 * Mendukung MySQL (Laragon / XAMPP / InfinityFree) dengan fallback otomatis ke SQLite lokal
 * agar seluruh fitur CRUD langsung berjalan saat demo tanpa error koneksi.
 */
function getPrdDb(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $driverPref = getenv('DB_DRIVER') ?: 'auto';
    $mysqlHost = getenv('DB_HOST') ?: '127.0.0.1';
    $mysqlPort = getenv('DB_PORT') ?: '3306';
    $mysqlDb = getenv('DB_NAME') ?: 'duofree_prd_only';
    $mysqlUser = getenv('DB_USER') ?: 'root';
    $mysqlPass = getenv('DB_PASS') ?: '';

    $mysqlError = null;
    if ($driverPref === 'mysql' || ($driverPref === 'auto' && extension_loaded('pdo_mysql'))) {
        try {
            $dsn = "mysql:host={$mysqlHost};port={$mysqlPort};dbname={$mysqlDb};charset=utf8mb4";
            $pdo = new PDO($dsn, $mysqlUser, $mysqlPass, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_TIMEOUT => 3,
            ]);
            ensureSeededPrd($pdo, 'mysql');
            return $pdo;
        } catch (Throwable $e) {
            $mysqlError = $e->getMessage();
            if ($driverPref === 'mysql' || !extension_loaded('pdo_sqlite')) {
                http_response_code(500);
                echo '<div style="font-family:sans-serif;max-width:640px;margin:40px auto;padding:20px;border:2px solid #dc2626;border-radius:8px;background:#fef2f2;color:#7f1d1d;">';
                echo '<h2>Koneksi Database MySQL Gagal</h2>';
                echo '<p>Periksa pengaturan <code>$mysqlHost</code>, <code>$mysqlDb</code>, <code>$mysqlUser</code>, dan <code>$mysqlPass</code> di <code>prd-only/config/database.php</code>.</p>';
                echo '<p><strong>Detail:</strong> ' . htmlspecialchars($mysqlError, ENT_QUOTES, 'UTF-8') . '</p>';
                echo '</div>';
                exit;
            }
            // Fallback ke SQLite jika daemon MySQL lokal belum dijalankan
        }
    }

    if (!extension_loaded('pdo_sqlite')) {
        http_response_code(500);
        exit('Driver PDO MySQL dan SQLite tidak tersedia di server ini.');
    }

    $sqliteDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'database';
    if (!is_dir($sqliteDir)) {
        mkdir($sqliteDir, 0777, true);
    }
    $sqlitePath = getenv('SQLITE_PATH') ?: ($sqliteDir . DIRECTORY_SEPARATOR . 'prd_only.sqlite');
    $pdo = new PDO('sqlite:' . $sqlitePath, null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    ensureSeededPrd($pdo, 'sqlite');
    return $pdo;
}

function ensureSeededPrd(PDO $pdo, string $driver): void
{
    if ($driver === 'mysql' && $pdo->query("SHOW TABLES LIKE 'user_state'")->fetchColumn()) {
        return;
    }
    $autoInc = $driver === 'mysql' ? 'INT AUTO_INCREMENT PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
    $ddlStatements = [
        "CREATE TABLE IF NOT EXISTS user_state (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            xp INTEGER NOT NULL,
            daily_xp INTEGER NOT NULL,
            daily_goal_xp INTEGER NOT NULL,
            streak_days INTEGER NOT NULL,
            battery INTEGER NOT NULL,
            max_battery INTEGER NOT NULL,
            streak_paused INTEGER NOT NULL DEFAULT 0,
            pause_days INTEGER NOT NULL DEFAULT 2,
            pause_reason TEXT NOT NULL,
            pause_until TEXT NULL,
            cache_mb INTEGER NOT NULL DEFAULT 28,
            promo_dismissed INTEGER NOT NULL DEFAULT 0,
            completed_lessons TEXT NOT NULL,
            active_unit_id INTEGER NULL,
            active_lesson_id INTEGER NULL,
            active_q_index INTEGER NOT NULL DEFAULT 0,
            active_correct_count INTEGER NOT NULL DEFAULT 0,
            active_attempts_count INTEGER NOT NULL DEFAULT 0,
            replaced_question_ids TEXT NOT NULL
        )",
        "CREATE TABLE IF NOT EXISTS units (
            id INTEGER PRIMARY KEY,
            section_label TEXT NOT NULL,
            title TEXT NOT NULL,
            description TEXT NOT NULL,
            grammar_formula TEXT NOT NULL,
            grammar_rule_basic TEXT NOT NULL,
            grammar_rule_singular TEXT NOT NULL,
            grammar_tip TEXT NOT NULL
        )",
        "CREATE TABLE IF NOT EXISTS lessons (
            id INTEGER PRIMARY KEY,
            unit_id INTEGER NOT NULL,
            order_no INTEGER NOT NULL,
            title TEXT NOT NULL,
            subtitle TEXT NOT NULL,
            xp_reward INTEGER NOT NULL
        )",
        "CREATE TABLE IF NOT EXISTS questions (
            id INTEGER PRIMARY KEY,
            lesson_id INTEGER NOT NULL,
            order_no INTEGER NOT NULL,
            q_type TEXT NOT NULL,
            prompt TEXT NOT NULL,
            audio_text TEXT NULL,
            options_json TEXT NOT NULL,
            correct_index INTEGER NOT NULL,
            explanation TEXT NOT NULL,
            fallback_prompt TEXT NULL,
            fallback_options_json TEXT NULL,
            fallback_correct_index INTEGER NULL,
            fallback_explanation TEXT NULL
        )",
        "CREATE TABLE IF NOT EXISTS mistakes (
            id {$autoInc},
            unit_title TEXT NOT NULL,
            prompt TEXT NOT NULL,
            chosen_answer TEXT NOT NULL,
            correct_answer TEXT NOT NULL,
            explanation TEXT NOT NULL,
            created_at TEXT NOT NULL
        )",
        "CREATE TABLE IF NOT EXISTS streak_pauses (
            id {$autoInc},
            days INTEGER NOT NULL,
            reason TEXT NOT NULL,
            pause_until TEXT NOT NULL,
            created_at TEXT NOT NULL
        )"
    ];
    foreach ($ddlStatements as $ddl) {
        $pdo->exec($ddl);
    }

    $userCount = (int) $pdo->query('SELECT COUNT(*) FROM user_state WHERE id = 1')->fetchColumn();
    if ($userCount === 0) {
        $stmt = $pdo->prepare('INSERT INTO user_state (id, name, xp, daily_xp, daily_goal_xp, streak_days, battery, max_battery, streak_paused, pause_days, pause_reason, pause_until, cache_mb, promo_dismissed, completed_lessons, active_unit_id, active_lesson_id, active_q_index, active_correct_count, active_attempts_count, replaced_question_ids) VALUES (1, ?, 240, 15, 30, 124, 2, 5, 0, 2, ?, NULL, 28, 0, ?, NULL, NULL, 0, 0, 0, ?)');
        $stmt->execute(['Rizky Ramadhan', 'Sedang sakit / pemulihan kesehatan', '1,2', '']);
    }

    $unitCount = (int) $pdo->query('SELECT COUNT(*) FROM units')->fetchColumn();
    if ($unitCount === 0) {
        $units = [
            [1, 'Bagian 1 • Unit 1', 'Sapaan & Subjek Dasar', 'Mengenal kata ganti subjek (I, You, We, They, He, She, It) dan to be.', 'Subjek + am / is / are + Pelengkap', 'I -> am | You/We/They -> are', 'He / She / It -> is', 'Gunakan is khusus untuk He/She/It.'],
            [2, 'Bagian 2 • Unit 2 (Aktif)', 'Simple Present Tense', 'Pola kebiasaan sehari-hari dan aturan akhiran +s/-es untuk subjek tunggal.', 'Subjek + Verb 1 (+ s/es)', 'I / You / We / They -> Verb 1 Dasar (They read)', 'He / She / It -> Verb 1 + s/es (She reads)', 'Jangan lupa akhiran -s/-es pada subjek tunggal He/She/It.'],
        ];
        $uStmt = $pdo->prepare('INSERT INTO units VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
        foreach ($units as $u) {
            $uStmt->execute($u);
        }

        $lessons = [
            [1, 1, 1, 'Sapaan Pagi & Malam', 'Kosakata salam harian (1 Soal)', 15],
            [2, 2, 1, 'Kata Kerja Dasar (I/You/We/They)', 'Kebiasaan subjek dasar (1 Soal)', 20],
            [3, 2, 2, 'Aturan Subjek He / She / It', 'Latihan utama PRD & WS 12 (5 Soal)', 25],
            [4, 2, 3, 'Kalimat Negatif & Tanya', 'Pola Do dan Does (1 Soal)', 25],
        ];
        $lStmt = $pdo->prepare('INSERT INTO lessons VALUES (?, ?, ?, ?, ?, ?)');
        foreach ($lessons as $l) {
            $lStmt->execute($l);
        }

        $questions = [
            [1, 3, 1, 'choice', '"They ____ to the library every afternoon."', null, json_encode(['go', 'goes', 'going']), 0, 'Subjek jamak They memakai kata kerja dasar tanpa -s/-es (go). Bentuk goes hanya untuk He, She, atau It.', null, null, null, null],
            [2, 3, 2, 'listening', 'Putar audio lalu pilih arti kalimat: "She goes to campus every morning."', 'She goes to campus every morning.', json_encode(['Dia pergi ke kampus setiap pagi.', 'Mereka belajar di perpustakaan.', 'Kami sarapan sebelum kuliah.']), 0, 'Kalimat tersebut berarti dia perempuan pergi ke kampus setiap pagi.', '"He ____ to campus at 7 AM every day."', json_encode(['goes', 'go', 'going']), 0, 'Subjek tunggal He membutuhkan tambahan -es menjadi goes. Bentuk dasar go hanya untuk subjek jamak.'],
            [3, 3, 3, 'choice', '"She ____ coffee every morning before studying."', null, json_encode(['drink', 'drinks', 'drinking']), 1, 'Subjek tunggal She wajib diikuti akhiran -s pada kata kerja dasar menjadi drinks.', null, null, null, null],
            [4, 3, 4, 'choice', 'Pilih terjemahan yang tepat untuk: "Dia (lk) membaca buku setiap hari."', null, json_encode(['He read books every day.', 'He reads books every day.', 'He reading books every day.']), 1, 'Subjek He memakai kata kerja berakhiran -s yaitu reads. Bentuk dasar read untuk I/You/We/They.', null, null, null, null],
            [5, 3, 5, 'choice', 'Manakah kalimat Simple Present Tense yang benar?', null, json_encode(['He study at 6 AM every day.', 'He studies at 6 AM every day.', 'He studying at 6 AM every day.']), 1, 'Kata kerja berakhiran konsonan + y (study) berubah menjadi -ies (studies) untuk subjek tunggal He.', null, null, null, null],
            [6, 1, 1, 'choice', '"Good morning, everyone!" artinya:', null, json_encode(['Selamat pagi, semuanya!', 'Selamat malam, teman!', 'Sampai jumpa lagi!']), 0, 'Good morning digunakan untuk menyapa pada pagi hari.', null, null, null, null],
            [7, 2, 1, 'choice', '"I ____ coffee at 7 AM every day."', null, json_encode(['drink', 'drinks', 'drinking']), 0, 'Subjek I memakai kata kerja dasar tanpa akhiran -s.', null, null, null, null],
            [8, 4, 1, 'choice', '"She ____ not like noisy places."', null, json_encode(['do', 'does', 'is']), 1, 'Subjek tunggal She memakai kata bantu does pada kalimat negatif.', null, null, null, null],
        ];
        $qStmt = $pdo->prepare('INSERT INTO questions VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
        foreach ($questions as $q) {
            $qStmt->execute($q);
        }
    }
}
