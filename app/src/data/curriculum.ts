import type { RefillQuestion, UnitItem } from '../types';

export const FOUR_HOURS_MS = 4 * 60 * 60 * 1000;

export const CURRICULUM_UNITS: UnitItem[] = [
  {
    id: 'unit-1',
    sectionLabel: 'Bagian 1 • Unit 1',
    title: 'Sapaan & Subjek Dasar',
    description: 'Mengenal kata ganti subjek (I, You, We, They, He, She, It) dan sapaan sehari-hari.',
    theme: 'blue',
    grammarNote: {
      unitId: 'unit-1',
      unitTitle: 'Sapaan & Subjek Dasar',
      conceptTitle: 'Subjek Dasar & Kata Kerja "To Be"',
      coreFormula: 'Subjek + am / is / are + Pelengkap',
      conceptDescription: 'Kata ganti subjek menentukan pasangan to be (am, is, are) dalam kalimat perkenalan dan fakta diri.',
      ruleCards: [
        {
          groupLabel: 'I / You / We / They',
          formula: 'I → am  |  You/We/They → are',
          example: 'We are students.',
          tone: 'green'
        },
        {
          groupLabel: 'He / She / It',
          formula: 'He / She / It → is',
          example: 'She is my classmate.',
          tone: 'blue'
        }
      ],
      examples: [
        { en: 'I am a university student.', id: 'Saya adalah mahasiswa.' },
        { en: 'They are ready to study.', id: 'Mereka siap untuk belajar.' }
      ],
      tip: 'Gunakan "is" khusus untuk subjek tunggal orang ketiga (He, She, It), dan "are" untuk jamak.'
    },
    lessons: [
      {
        id: 'u1-l1',
        unitId: 'unit-1',
        order: 1,
        title: 'Sapaan Pagi & Malam',
        subtitle: 'Kosakata salam harian (3 Soal)',
        xpReward: 15,
        questions: [
          {
            id: 'u1l1-q1',
            type: 'choice',
            label: 'Pilih arti yang tepat:',
            prompt: '"Good morning, everyone!"',
            options: ['Selamat pagi, semuanya!', 'Selamat tidur, teman!', 'Sampai jumpa besok!'],
            correctIndex: 0,
            explanation: '"Good morning" digunakan untuk menyapa pada pagi hari. "Everyone" berarti semua orang atau semuanya.'
          },
          {
            id: 'u1l1-q2',
            type: 'choice',
            label: 'Lengkapi perkenalan diri:',
            prompt: '"I ____ a student at this campus."',
            options: ['is', 'am', 'are'],
            correctIndex: 1,
            explanation: 'Subjek "I" selalu berpasangan dengan to be "am" pada pola Simple Present. Pasangan "is" hanya untuk He, She, atau It.'
          },
          {
            id: 'u1l1-q3',
            type: 'wordbank',
            label: 'Susun kalimat bahasa Inggris:',
            prompt: 'Terjemahkan: "Mereka adalah teman saya."',
            indonesianHint: 'Mereka adalah teman saya.',
            tokens: ['They', 'are', 'my', 'friends', 'is', 'am'],
            correctSentence: 'They are my friends',
            explanation: 'Subjek jamak "They" wajib memakai to be "are", bukan "is" atau "am". Kata "my friends" menunjukkan bentuk jamak.'
          }
        ]
      },
      {
        id: 'u1-l2',
        unitId: 'unit-1',
        order: 2,
        title: 'Mengenal Subjek & To Be',
        subtitle: 'Penggunaan am, is, dan are (3 Soal)',
        xpReward: 15,
        questions: [
          {
            id: 'u1l2-q1',
            type: 'choice',
            label: 'Lengkapi kalimat berikut:',
            prompt: '"She ____ very diligent every semester."',
            options: ['are', 'am', 'is'],
            correctIndex: 2,
            explanation: 'Subjek tunggal "She" selalu berpasangan dengan "is". Bentuk "are" hanya dipakai untuk You, We, dan They.'
          },
          {
            id: 'u1l2-q2',
            type: 'listening',
            label: 'Latihan Mendengarkan (Listening):',
            prompt: 'Putar audio lalu pilih kalimat yang kamu dengar:',
            audioSentence: 'We are ready to learn today.',
            options: [
              'Kami siap belajar hari ini.',
              'Dia sedang pergi ke perpustakaan.',
              'Mereka belum mengerjakan tugas.'
            ],
            correctIndex: 0,
            explanation: 'Kalimat "We are ready to learn today" berarti kami siap belajar hari ini. Kata "ready" bermakna siap.',
            fallbackQuestion: {
              id: 'u1l2-q2-fb',
              type: 'choice',
              label: 'Soal Pengganti Mode Teks (Tanpa Penalti):',
              prompt: '"We ____ ready to learn English today."',
              options: ['are', 'is', 'am'],
              correctIndex: 0,
              explanation: 'Subjek jamak "We" membutuhkan to be "are". Bentuk "is" dan "am" tidak tepat untuk subjek jamak.'
            }
          },
          {
            id: 'u1l2-q3',
            type: 'choice',
            label: 'Pilih kalimat yang benar:',
            prompt: 'Manakah kalimat sapaan perkenalan yang tepat?',
            options: ['He are my brother.', 'He is my brother.', 'He am my brother.'],
            correctIndex: 1,
            explanation: 'Subjek tunggal "He" berpasangan dengan "is" menjadi "He is my brother". Gunakan "are" hanya untuk subjek jamak atau "you".'
          }
        ]
      }
    ]
  },
  {
    id: 'unit-2',
    sectionLabel: 'Bagian 2 • Unit 2 (Aktif)',
    title: 'Simple Present Tense',
    description: 'Pola kebiasaan sehari-hari dan aturan akhiran kata kerja +s/-es untuk subjek tunggal.',
    theme: 'green',
    grammarNote: {
      unitId: 'unit-2',
      unitTitle: 'Simple Present Tense',
      conceptTitle: 'Konsep Inti • Simple Present Tense',
      coreFormula: 'Subjek + Verb 1 (+ s/es)',
      conceptDescription: 'Digunakan untuk menyatakan fakta umum, rutinitas harian, dan kebiasaan yang berulang.',
      ruleCards: [
        {
          groupLabel: 'I / You / We / They',
          formula: 'Verb 1 Dasar',
          example: 'They read every night.',
          tone: 'green'
        },
        {
          groupLabel: 'He / She / It',
          formula: 'Verb 1 + s / es',
          example: 'She reads every night.',
          tone: 'blue'
        }
      ],
      examples: [
        { en: 'She reads a book every night.', id: 'Dia membaca buku setiap malam.' },
        { en: 'We study English together.', id: 'Kami belajar bahasa Inggris bersama.' }
      ],
      tip: 'Jangan lupa akhiran -s/-es pada subjek tunggal He/She/It (He goes, bukan He go), serta ubah akhiran konsonan + y menjadi -ies (studies).'
    },
    lessons: [
      {
        id: 'u2-l1',
        unitId: 'unit-2',
        order: 1,
        title: 'Kata Kerja Dasar (I/You/We/They)',
        subtitle: 'Kebiasaan harian subjek dasar (4 Soal)',
        xpReward: 20,
        questions: [
          {
            id: 'u2l1-q1',
            type: 'choice',
            label: 'Lengkapi kalimat berikut:',
            prompt: '"I ____ coffee at 7 AM every day."',
            options: ['drink', 'drinks', 'drinking'],
            correctIndex: 0,
            explanation: 'Subjek "I" menggunakan kata kerja dasar tanpa akhiran -s (drink). Akhiran -s hanya ditambahkan untuk subjek He, She, atau It.'
          },
          {
            id: 'u2l1-q2',
            type: 'choice',
            label: 'Pilih kata kerja yang tepat:',
            prompt: '"You and I ____ English on Mondays."',
            options: ['practices', 'practice', 'practicing'],
            correctIndex: 1,
            explanation: '"You and I" adalah subjek jamak (setara dengan We), sehingga kata kerja tetap bentuk dasar "practice".'
          },
          {
            id: 'u2l1-q3',
            type: 'wordbank',
            label: 'Susun kalimat kebiasaan:',
            prompt: 'Terjemahkan: "Kami belajar di perpustakaan."',
            indonesianHint: 'Kami belajar di perpustakaan.',
            tokens: ['We', 'study', 'in', 'the', 'library', 'studies'],
            correctSentence: 'We study in the library',
            explanation: 'Subjek jamak "We" menggunakan kata kerja dasar "study", bukan "studies". Susunan frasa tempatnya adalah "in the library".'
          },
          {
            id: 'u2l1-q4',
            type: 'choice',
            label: 'Pilih kalimat yang benar:',
            prompt: 'Manakah kalimat kebiasaan yang benar?',
            options: ['They walks to class.', 'They walk to class.', 'They walking to class.'],
            correctIndex: 1,
            explanation: 'Subjek "They" memakai kata kerja dasar tanpa -s ("walk"). Tambahan -s tidak boleh dipakai untuk subjek jamak.'
          }
        ]
      },
      {
        id: 'u2-l2',
        unitId: 'unit-2',
        order: 2,
        title: 'Aturan Subjek He / She / It',
        subtitle: 'Latihan utama PRD & WS 12 (5 Soal)',
        xpReward: 25,
        questions: [
          {
            id: 'u2l2-q1',
            type: 'choice',
            label: 'Lengkapi kalimat berikut:',
            prompt: '"They ____ to the library every afternoon."',
            options: ['go', 'goes', 'going'],
            correctIndex: 0,
            explanation: 'Subjek jamak "They" memakai kata kerja dasar tanpa akhiran -s/-es (go). Bentuk "goes" hanya dipakai untuk subjek tunggal He, She, atau It.'
          },
          {
            id: 'u2l2-q2',
            type: 'listening',
            label: 'Latihan Mendengarkan (Listening):',
            prompt: 'Putar audio lalu pilih arti kalimat yang kamu dengar:',
            audioSentence: 'She goes to campus every morning.',
            options: [
              'Dia pergi ke kampus setiap pagi.',
              'Mereka belajar bersama di perpustakaan.',
              'Kami sarapan sebelum bekerja.'
            ],
            correctIndex: 0,
            explanation: 'Audio berbunyi "She goes to campus every morning" yang berarti dia perempuan pergi ke kampus setiap pagi.',
            fallbackQuestion: {
              id: 'u2l2-q2-fb',
              type: 'choice',
              label: 'Soal Pengganti Mode Teks (Tanpa Penalti):',
              prompt: '"He ____ to campus at 7 AM every day."',
              options: ['goes', 'go', 'going'],
              correctIndex: 0,
              explanation: 'Subjek tunggal "He" membutuhkan tambahan -es pada kata kerja go menjadi "goes". Bentuk dasar go hanya untuk I, You, We, dan They.'
            }
          },
          {
            id: 'u2l2-q3',
            type: 'choice',
            label: 'Pilih kata kerja yang tepat:',
            prompt: '"She ____ coffee every morning before studying."',
            options: ['drink', 'drinks', 'drinking'],
            correctIndex: 1,
            explanation: 'Subjek tunggal orang ketiga (She) wajib diikuti akhiran -s pada kata kerja dasar menjadi "drinks". Kata kerja tanpa -s hanya dipakai untuk I, You, We, dan They.'
          },
          {
            id: 'u2l2-q4',
            type: 'wordbank',
            label: 'Susun kalimat dengan subjek tunggal:',
            prompt: 'Terjemahkan: "Dia (lk) membaca buku setiap hari."',
            indonesianHint: 'Dia membaca buku setiap hari.',
            tokens: ['He', 'reads', 'books', 'every', 'day', 'read'],
            correctSentence: 'He reads books every day',
            explanation: 'Subjek tunggal "He" wajib memakai kata kerja berakhiran -s yaitu "reads". Bentuk dasar "read" hanya dipakai untuk subjek I, You, We, atau They.'
          },
          {
            id: 'u2l2-q5',
            type: 'choice',
            label: 'Evaluasi Akhir Unit 2:',
            prompt: 'Manakah kalimat Simple Present Tense yang benar?',
            options: [
              'He study at 6 AM every day.',
              'He studies at 6 AM every day.',
              'He studying at 6 AM every day.'
            ],
            correctIndex: 1,
            explanation: 'Kata kerja berakhiran huruf -y setelah konsonan (study) berubah menjadi -ies (studies) untuk subjek tunggal "He".'
          }
        ]
      },
      {
        id: 'u2-l3',
        unitId: 'unit-2',
        order: 3,
        title: 'Kalimat Negatif & Tanya (Do/Does)',
        subtitle: 'Membentuk kalimat tidak & tanya (4 Soal)',
        xpReward: 25,
        questions: [
          {
            id: 'u2l3-q1',
            type: 'choice',
            label: 'Lengkapi kalimat negatif:',
            prompt: '"She ____ not like noisy places when studying."',
            options: ['do', 'does', 'is'],
            correctIndex: 1,
            explanation: 'Subjek tunggal "She" memakai kata bantu "does" untuk kalimat negatif Simple Present. Setelah "does", kata kerja kembali ke bentuk dasar (like).'
          },
          {
            id: 'u2l3-q2',
            type: 'choice',
            label: 'Lengkapi pertanyaan berikut:',
            prompt: '"____ they practice vocabulary every evening?"',
            options: ['Does', 'Do', 'Are'],
            correctIndex: 1,
            explanation: 'Subjek jamak "They" menggunakan kata bantu tanya "Do" pada awal kalimat. Gunakan "Does" hanya untuk subjek He, She, atau It.'
          },
          {
            id: 'u2l3-q3',
            type: 'listening',
            label: 'Latihan Mendengarkan (Listening):',
            prompt: 'Dengarkan audio lalu pilih artinya:',
            audioSentence: 'Does he review his grammar notes?',
            options: [
              'Apakah dia meninjau catatan tata bahasanya?',
              'Apakah kamu sudah makan siang hari ini?',
              'Apakah mereka berangkat ke kampus besok?'
            ],
            correctIndex: 0,
            explanation: 'Kalimat "Does he review his grammar notes?" menanyakan apakah dia meninjau catatan tata bahasanya. Setelah "Does", kata kerja "review" tidak memakai -s.',
            fallbackQuestion: {
              id: 'u2l3-q3-fb',
              type: 'choice',
              label: 'Soal Pengganti Mode Teks (Tanpa Penalti):',
              prompt: '"Does he ____ his grammar notes before the quiz?"',
              options: ['reviews', 'review', 'reviewing'],
              correctIndex: 1,
              explanation: 'Ketika sudah ada kata bantu "Does", kata kerja utama kembali ke bentuk dasar tanpa -s ("review").'
            }
          },
          {
            id: 'u2l3-q4',
            type: 'choice',
            label: 'Evaluasi Kalimat Negatif:',
            prompt: 'Pilih kalimat negatif yang paling tepat:',
            options: [
              'He does not goes to work on Sunday.',
              'He does not go to work on Sunday.',
              'He do not go to work on Sunday.'
            ],
            correctIndex: 1,
            explanation: 'Subjek "He" memakai "does not", dan kata kerja sesudahnya wajib kembali ke bentuk dasar "go" tanpa tambahan -es.'
          }
        ]
      }
    ]
  },
  {
    id: 'unit-3',
    sectionLabel: 'Bagian 3 • Unit 3',
    title: 'Aktivitas Kampus & Present Continuous',
    description: 'Menjelaskan kegiatan yang sedang berlangsung sekarang di lingkungan kuliah.',
    theme: 'purple',
    grammarNote: {
      unitId: 'unit-3',
      unitTitle: 'Present Continuous Tense',
      conceptTitle: 'Sedang Terjadi Saat Ini (Verb-ing)',
      coreFormula: 'Subjek + am / is / are + Verb-ing',
      conceptDescription: 'Dipakai untuk aktivitas yang sedang berlangsung tepat saat kalimat diucapkan.',
      ruleCards: [
        {
          groupLabel: 'I → am | You/We/They → are',
          formula: 'to be + Verb-ing',
          example: 'We are discussing UX.',
          tone: 'green'
        },
        {
          groupLabel: 'He / She / It → is',
          formula: 'is + Verb-ing',
          example: 'She is writing notes.',
          tone: 'blue'
        }
      ],
      examples: [
        { en: 'I am preparing my presentation.', id: 'Saya sedang menyiapkan presentasi saya.' },
        { en: 'They are testing the prototype now.', id: 'Mereka sedang menguji prototipe sekarang.' }
      ],
      tip: 'Selalu sertakan "am/is/are" sebelum kata kerja berakhiran -ing. Jangan menulis "She writing" tanpa "is".'
    },
    lessons: [
      {
        id: 'u3-l1',
        unitId: 'unit-3',
        order: 1,
        title: 'Kegiatan di Kelas & Lab',
        subtitle: 'Pola am/is/are + Verb-ing (3 Soal)',
        xpReward: 20,
        questions: [
          {
            id: 'u3l1-q1',
            type: 'choice',
            label: 'Lengkapi aktivitas saat ini:',
            prompt: '"Right now, Rizky ____ designing a mobile wireframe."',
            options: ['is', 'are', 'does'],
            correctIndex: 0,
            explanation: 'Nama tunggal "Rizky" (setara He) menggunakan to be "is" sebelum kata kerja berakhiran -ing ("designing").'
          },
          {
            id: 'u3l1-q2',
            type: 'wordbank',
            label: 'Susun kalimat aktivitas berlangsung:',
            prompt: 'Terjemahkan: "Kami sedang menguji prototipe sekarang."',
            indonesianHint: 'Kami sedang menguji prototipe sekarang.',
            tokens: ['We', 'are', 'testing', 'the', 'prototype', 'now', 'is'],
            correctSentence: 'We are testing the prototype now',
            explanation: 'Subjek jamak "We" membutuhkan "are" diikuti Verb-ing "testing" untuk kejadian yang sedang berlangsung sekarang ("now").'
          },
          {
            id: 'u3l1-q3',
            type: 'choice',
            label: 'Pilih bentuk kata kerja tepat:',
            prompt: '"Look! The students ____ notes carefully."',
            options: ['is taking', 'are taking', 'take'],
            correctIndex: 1,
            explanation: 'Penanda waktu "Look!" menandakan aksi sedang terjadi dan subjek jamak "the students" memakai "are taking".'
          }
        ]
      }
    ]
  }
];

export const REFILL_QUESTION_POOL: RefillQuestion[] = [
  { id: 'rf-1', prompt: 'Ulasan Kilat: "I ____ a book before sleeping."', options: ['read', 'reads'], correctIndex: 0 },
  { id: 'rf-2', prompt: 'Ulasan Kilat: "She ____ to music every evening."', options: ['listen', 'listens'], correctIndex: 1 },
  { id: 'rf-3', prompt: 'Ulasan Kilat: "They ____ English every day."', options: ['speak', 'speaks'], correctIndex: 0 },
  { id: 'rf-4', prompt: 'Ulasan Kilat: "He ____ coffee at 7 AM."', options: ['drinks', 'drink'], correctIndex: 0 },
  { id: 'rf-5', prompt: 'Ulasan Kilat: "We ____ students at this university."', options: ['is', 'are'], correctIndex: 1 },
  { id: 'rf-6', prompt: 'Ulasan Kilat: "Does she ____ the grammar notes?"', options: ['read', 'reads'], correctIndex: 0 },
  { id: 'rf-7', prompt: 'Ulasan Kilat: "My sister ____ English diligently."', options: ['study', 'studies'], correctIndex: 1 },
  { id: 'rf-8', prompt: 'Ulasan Kilat: "You ____ very focused today!"', options: ['are', 'is'], correctIndex: 0 }
];
