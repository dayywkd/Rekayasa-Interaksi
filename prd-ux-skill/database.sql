-- Skema Database MySQL untuk Project PRD + UX Skill (DuoFree High-Fidelity)
-- Impor file ini via phpMyAdmin (Laragon / XAMPP / Hosting PHP)

CREATE DATABASE IF NOT EXISTS `duofree_prd_ux_skill` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `duofree_prd_ux_skill`;

CREATE TABLE IF NOT EXISTS `user_state` (
  `id` INT PRIMARY KEY DEFAULT 1,
  `name` VARCHAR(100) NOT NULL DEFAULT 'Rizky Ramadhan',
  `xp` INT NOT NULL DEFAULT 240,
  `daily_xp` INT NOT NULL DEFAULT 15,
  `daily_goal_xp` INT NOT NULL DEFAULT 30,
  `streak_days` INT NOT NULL DEFAULT 124,
  `battery` INT NOT NULL DEFAULT 2,
  `max_battery` INT NOT NULL DEFAULT 5,
  `streak_paused` TINYINT(1) NOT NULL DEFAULT 0,
  `pause_days` INT NOT NULL DEFAULT 2,
  `pause_reason` VARCHAR(255) NOT NULL DEFAULT 'Sedang sakit / pemulihan kesehatan',
  `pause_until` DATE NULL,
  `cache_mb` INT NOT NULL DEFAULT 28,
  `last_cache_cleanup_at` DATETIME NULL,
  `sound_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `promo_dismissed` TINYINT(1) NOT NULL DEFAULT 0,
  `completed_lessons` TEXT NOT NULL,
  `active_unit_id` INT NULL,
  `active_lesson_id` INT NULL,
  `active_q_index` INT NOT NULL DEFAULT 0,
  `active_correct_count` INT NOT NULL DEFAULT 0,
  `active_attempts_count` INT NOT NULL DEFAULT 0,
  `active_mistakes_session` INT NOT NULL DEFAULT 0,
  `replaced_question_ids` TEXT NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `units` (
  `id` INT PRIMARY KEY,
  `section_label` VARCHAR(80) NOT NULL,
  `title` VARCHAR(120) NOT NULL,
  `description` TEXT NOT NULL,
  `theme` VARCHAR(20) NOT NULL DEFAULT 'green',
  `concept_title` VARCHAR(140) NOT NULL,
  `grammar_formula` VARCHAR(150) NOT NULL,
  `grammar_rule_basic` VARCHAR(255) NOT NULL,
  `grammar_rule_singular` VARCHAR(255) NOT NULL,
  `example_1_en` VARCHAR(255) NOT NULL,
  `example_1_id` VARCHAR(255) NOT NULL,
  `example_2_en` VARCHAR(255) NOT NULL,
  `example_2_id` VARCHAR(255) NOT NULL,
  `grammar_tip` TEXT NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `lessons` (
  `id` INT PRIMARY KEY,
  `unit_id` INT NOT NULL,
  `order_no` INT NOT NULL,
  `title` VARCHAR(150) NOT NULL,
  `subtitle` VARCHAR(150) NOT NULL,
  `xp_reward` INT NOT NULL DEFAULT 25
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `questions` (
  `id` INT PRIMARY KEY,
  `lesson_id` INT NOT NULL,
  `order_no` INT NOT NULL,
  `q_type` ENUM('choice','listening') NOT NULL DEFAULT 'choice',
  `label` VARCHAR(140) NOT NULL,
  `prompt` TEXT NOT NULL,
  `audio_text` VARCHAR(255) NULL,
  `options_json` TEXT NOT NULL,
  `correct_index` INT NOT NULL,
  `explanation` TEXT NOT NULL,
  `fallback_prompt` TEXT NULL,
  `fallback_options_json` TEXT NULL,
  `fallback_correct_index` INT NULL,
  `fallback_explanation` TEXT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `mistakes` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `unit_id` INT NOT NULL DEFAULT 2,
  `unit_title` VARCHAR(120) NOT NULL,
  `prompt` TEXT NOT NULL,
  `chosen_answer` VARCHAR(255) NOT NULL,
  `correct_answer` VARCHAR(255) NOT NULL,
  `explanation` TEXT NOT NULL,
  `mastered` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `streak_pauses` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `days` INT NOT NULL,
  `reason` VARCHAR(255) NOT NULL,
  `pause_until` DATE NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT INTO `user_state` (`id`, `completed_lessons`, `replaced_question_ids`) VALUES
(1, '1,2,3', '')
ON DUPLICATE KEY UPDATE `id` = `id`;

INSERT INTO `units` (`id`, `section_label`, `title`, `description`, `theme`, `concept_title`, `grammar_formula`, `grammar_rule_basic`, `grammar_rule_singular`, `example_1_en`, `example_1_id`, `example_2_en`, `example_2_id`, `grammar_tip`) VALUES
(1, 'Bagian 1 • Unit 1', 'Sapaan & Subjek Dasar', 'Mengenal kata ganti subjek (I, You, We, They, He, She, It) dan sapaan sehari-hari.', 'blue', 'Subjek Dasar & Kata Kerja To Be', 'Subjek + am / is / are + Pelengkap', 'I → am  |  You / We / They → are', 'He / She / It → is', 'I am a university student.', 'Saya adalah mahasiswa.', 'They are ready to study.', 'Mereka siap untuk belajar.', 'Gunakan "is" khusus untuk subjek tunggal orang ketiga (He, She, It), dan "are" untuk jamak.'),
(2, 'Bagian 2 • Unit 2 (Aktif)', 'Simple Present Tense', 'Pola kebiasaan sehari-hari dan aturan akhiran kata kerja +s/-es untuk subjek tunggal.', 'green', 'Konsep Inti • Simple Present Tense', 'Subjek + Verb 1 (+ s/es)', 'I / You / We / They → Verb 1 Dasar', 'He / She / It → Verb 1 + s / es', 'She reads a book every night.', 'Dia membaca buku setiap malam.', 'We study English together.', 'Kami belajar bahasa Inggris bersama.', 'Jangan lupa akhiran -s/-es pada subjek tunggal He/She/It (He goes, bukan He go).'),
(3, 'Bagian 3 • Unit 3', 'Aktivitas Kampus & Present Continuous', 'Menjelaskan kegiatan yang sedang berlangsung saat ini di lingkungan kuliah.', 'purple', 'Sedang Terjadi Saat Ini (Verb-ing)', 'Subjek + am / is / are + Verb-ing', 'I → am | You / We / They → are + Verb-ing', 'He / She / It → is + Verb-ing', 'I am preparing my presentation.', 'Saya sedang menyiapkan presentasi saya.', 'They are testing the app now.', 'Mereka sedang menguji aplikasi sekarang.', 'Selalu sertakan am/is/are sebelum kata kerja berakhiran -ing.')
ON DUPLICATE KEY UPDATE `title` = VALUES(`title`);

INSERT INTO `lessons` (`id`, `unit_id`, `order_no`, `title`, `subtitle`, `xp_reward`) VALUES
(1, 1, 1, 'Sapaan Pagi & Malam', 'Kosakata salam harian (1 Soal)', 15),
(2, 1, 2, 'Mengenal Subjek & To Be', 'Penggunaan am, is, dan are (1 Soal)', 15),
(3, 2, 1, 'Kata Kerja Dasar (I/You/We/They)', 'Kebiasaan harian subjek dasar (1 Soal)', 20),
(4, 2, 2, 'Aturan Subjek He / She / It', 'Latihan Inti & Evaluasi (5 Soal)', 25),
(5, 2, 3, 'Kalimat Negatif & Tanya (Do/Does)', 'Membentuk kalimat tidak & tanya (1 Soal)', 25),
(6, 3, 1, 'Kegiatan di Kelas & Lab', 'Pola am/is/are + Verb-ing (1 Soal)', 20)
ON DUPLICATE KEY UPDATE `title` = VALUES(`title`);

INSERT INTO `questions` (`id`, `lesson_id`, `order_no`, `q_type`, `label`, `prompt`, `audio_text`, `options_json`, `correct_index`, `explanation`, `fallback_prompt`, `fallback_options_json`, `fallback_correct_index`, `fallback_explanation`) VALUES
(1, 4, 1, 'choice', 'Lengkapi kalimat berikut:', '"They ____ to the library every afternoon."', NULL, '["go","goes","going"]', 0, 'Subjek jamak "They" memakai kata kerja dasar tanpa akhiran -s/-es (go). Bentuk "goes" hanya dipakai untuk He, She, atau It.', NULL, NULL, NULL, NULL),
(2, 4, 2, 'listening', 'Latihan Mendengarkan (Audio):', 'Putar audio lalu pilih arti kalimat yang kamu dengar:', 'She goes to campus every morning.', '["Dia pergi ke kampus setiap pagi.","Mereka belajar bersama di perpustakaan.","Kami sarapan sebelum bekerja."]', 0, 'Audio berbunyi "She goes to campus every morning" yang berarti dia perempuan pergi ke kampus setiap pagi.', '"He ____ to campus at 7 AM every day."', '["goes","go","going"]', 0, 'Subjek tunggal "He" membutuhkan tambahan -es menjadi "goes". Bentuk dasar go hanya untuk I, You, We, dan They.'),
(3, 4, 3, 'choice', 'Pilih kata kerja yang tepat:', '"She ____ coffee every morning before studying."', NULL, '["drink","drinks","drinking"]', 1, 'Subjek tunggal orang ketiga (She) wajib diikuti akhiran -s menjadi "drinks". Bentuk dasar hanya untuk I, You, We, dan They.', NULL, NULL, NULL, NULL),
(4, 4, 4, 'choice', 'Pilih kalimat terjemahan yang tepat:', 'Terjemahkan: "Dia (lk) membaca buku setiap hari."', NULL, '["He read books every day.","He reads books every day.","He reading books every day."]', 1, 'Subjek tunggal "He" wajib memakai kata kerja berakhiran -s yaitu "reads". Bentuk dasar "read" hanya untuk subjek jamak.', NULL, NULL, NULL, NULL),
(5, 4, 5, 'choice', 'Evaluasi Akhir Unit 2:', 'Manakah kalimat Simple Present Tense yang benar?', NULL, '["He study at 6 AM every day.","He studies at 6 AM every day.","He studying at 6 AM every day."]', 1, 'Kata kerja berakhiran huruf konsonan + y (study) berubah menjadi -ies (studies) untuk subjek tunggal "He".', NULL, NULL, NULL, NULL),
(6, 1, 1, 'choice', 'Pilih arti yang tepat:', '"Good morning, everyone!"', NULL, '["Selamat pagi, semuanya!","Selamat malam, teman!","Sampai jumpa besok!"]', 0, '"Good morning" digunakan untuk menyapa pada pagi hari.', NULL, NULL, NULL, NULL),
(7, 2, 1, 'choice', 'Lengkapi kalimat berikut:', '"She ____ very diligent every semester."', NULL, '["are","am","is"]', 2, 'Subjek tunggal "She" selalu berpasangan dengan "is".', NULL, NULL, NULL, NULL),
(8, 3, 1, 'choice', 'Lengkapi kalimat kebiasaan:', '"I ____ coffee at 7 AM every day."', NULL, '["drink","drinks","drinking"]', 0, 'Subjek "I" memakai kata kerja dasar tanpa akhiran -s.', NULL, NULL, NULL, NULL),
(9, 5, 1, 'choice', 'Lengkapi kalimat negatif:', '"She ____ not like noisy places when studying."', NULL, '["do","does","is"]', 1, 'Subjek tunggal "She" memakai kata bantu "does" untuk kalimat negatif.', NULL, NULL, NULL, NULL),
(10, 6, 1, 'choice', 'Lengkapi aktivitas saat ini:', '"Right now, Rizky ____ designing a mobile wireframe."', NULL, '["is","are","does"]', 0, 'Nama tunggal "Rizky" menggunakan to be "is" sebelum Verb-ing.', NULL, NULL, NULL, NULL)
ON DUPLICATE KEY UPDATE `prompt` = VALUES(`prompt`);
