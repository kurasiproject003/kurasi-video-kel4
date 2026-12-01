// data.js
// Data topik pembelajaran terkurasi (2 materi terpilih per mata kuliah untuk uji coba)
// Edit atau tambah/hapus topik & link YouTube di berkas ini tanpa mengubah struktur utama index.html.

const TOPIK_PEMBELAJARAN = [
  {
    "id": "dte-1",
    "course": "Dasar Teknik Elektro",
    "week": "Pekan 1",
    "title": "01. Besaran Dasar Listrik: Muatan, Arus, Tegangan & Daya",
    "cpmk": "CPMK-1: Besaran pokok kelistrikan SI & konvensi tanda pasif.",
    "summary": "Arus listrik (I) merupakan laju aliran muatan listrik per satuan waktu dalam satuan ampere (A). Tegangan listrik (V) menyatakan energi untuk memindahkan satu satuan muatan antar-dua titik dalam satuan volt (V), sedangkan daya listrik (P) adalah hasil kali tegangan dan kuat arus dalam satuan watt (W).",
    "ytId": "F_vLWkkOywA",
    "glossary": [
      {
        "term": "Beda Potensial",
        "def": "Selisih energi potensial listrik per satuan muatan di antara dua titik pada suatu penghantar."
      },
      {
        "term": "Konvensi Tanda Pasif",
        "def": "Aturan arah arus masuk ke terminal positif komponen untuk menandai penyerapan daya."
      }
    ]
  },
  {
    "id": "dte-2",
    "course": "Dasar Teknik Elektro",
    "week": "Pekan 2",
    "title": "02. Hukum Ohm dan Hukum Kirchhoff (KCL & KVL)",
    "cpmk": "CPMK-2: Analisis distribusi arus dan tegangan pada rangkaian DC.",
    "summary": "Hukum Ohm menyatakan kuat arus pada penghantar logam berbanding lurus dengan beda potensial pada suhu tetap. Hukum Arus Kirchhoff (KCL) menegaskan jumlah aljabar arus pada satu titik simpul sama dengan nol, sedangkan Hukum Tegangan Kirchhoff (KVL) menyatakan jumlah aljabar tegangan dalam satu lintasan tertutup (loop) bernilai nol.",
    "ytId": "HsLLq6Rm5tU",
    "glossary": [
      {
        "term": "Simpul (Node)",
        "def": "Titik pertemuan dua atau lebih cabang penghantar di dalam suatu rangkaian listrik."
      },
      {
        "term": "Lintasan Tertutup (Loop)",
        "def": "Jalur konduktif tertutup yang berawal dan berakhir pada simpul yang sama."
      }
    ]
  },
  {
    "id": "kal-1",
    "course": "Kalkulus Dasar",
    "week": "Pekan 1",
    "title": "01. Sistem Bilangan Real, Pertidaksamaan & Nilai Mutlak",
    "cpmk": "CPMK-1: Himpunan penyelesaian pertidaksamaan pada garis bilangan real.",
    "summary": "Sistem bilangan real mencakup gabungan bilangan rasional dan irasional pada garis bilangan kontinu. Saat mengalikan kedua ruas pertidaksamaan dengan bilangan negatif, tanda ketidaksamaan wajib dibalik. Nilai mutlak menyatakan jarak bilangan dari titik nol sehingga nilainya selalu tak-negatif.",
    "ytId": "fUvUeU8SemE",
    "glossary": [
      {
        "term": "Selang (Interval)",
        "def": "Himpunan bagian bilangan real yang memuat seluruh bilangan di antara dua titik batas."
      },
      {
        "term": "Nilai Mutlak",
        "def": "Besaran skalar suatu bilangan real tanpa memperhatikan tanda positif maupun negatifnya."
      }
    ]
  },
  {
    "id": "kal-2",
    "course": "Kalkulus Dasar",
    "week": "Pekan 2",
    "title": "02. Konsep Limit Fungsi Aljabar dan Kekontinuan",
    "cpmk": "CPMK-2: Evaluasi limit fungsi dan pengujian syarat kekontinuan.",
    "summary": "Limit fungsi menggambarkan perilaku nilai f(x) saat peubah bebas x mendekati konstanta c dari kiri maupun kanan. Jika substitusi langsung menghasilkan bentuk tak tentu 0/0, dilakukan pemfaktoran aljabar atau perkalian sekawan.",
    "ytId": "riXcZT2ICjA",
    "glossary": [
      {
        "term": "Bentuk Tak Tentu",
        "def": "Ekspresi matematis seperti 0/0 yang nilainya belum dapat dipastikan sebelum penyederhanaan aljabar."
      },
      {
        "term": "Kekontinuan",
        "def": "Sifat fungsi di titik c ketika nilai fungsi dan nilai limitnya ada serta bernilai sama."
      }
    ]
  },
  {
    "id": "fis-1",
    "course": "Fisika",
    "week": "Pekan 1",
    "title": "01. Besaran Vektor, Komponen, dan Perkalian Vektor",
    "cpmk": "CPMK-1: Penjumlahan vektor analitis serta perkalian titik dan silang.",
    "summary": "Besaran vektor memiliki magnitudo dan arah dalam ruang tiga dimensi. Perkalian titik (dot product) menghasilkan besaran skalar, sedangkan perkalian silang (cross product) menghasilkan vektor baru yang tegak lurus bidang asal.",
    "ytId": "fNk_zzaMoSs",
    "glossary": [
      {
        "term": "Resultan Vektor",
        "def": "Vektor tunggal yang mewakili hasil penjumlahan dua atau lebih vektor."
      },
      {
        "term": "Vektor Satuan",
        "def": "Vektor dengan magnitudo tepat satu yang menunjukkan arah sumbu koordinat."
      }
    ]
  },
  {
    "id": "fis-2",
    "course": "Fisika",
    "week": "Pekan 2",
    "title": "02. Hukum Coulomb dan Kuat Medan Elektrostatis",
    "cpmk": "CPMK-2: Perhitungan gaya elektrostatis dan medan listrik muatan titik.",
    "summary": "Besar gaya elektrostatis antara dua muatan statis berbanding lurus dengan hasil kali kedua muatan dan berbanding terbalik dengan kuadrat jarak pisahnya.",
    "ytId": "k1726_l4f88",
    "glossary": [
      {
        "term": "Permitivitas Vakum",
        "def": "Konstanta fisika yang menggambarkan kemampuan ruang hampa meneruskan medan listrik."
      },
      {
        "term": "Prinsip Superposisi",
        "def": "Gaya total merupakan jumlah vektor dari gaya tiap muatan secara terpisah."
      }
    ]
  },
  {
    "id": "alj-1",
    "course": "Aljabar Linear",
    "week": "Pekan 1",
    "title": "01. Operasi Dasar Matriks dan Matriks Transpos",
    "cpmk": "CPMK-1: Penjumlahan, perkalian matriks, dan operasi transpos.",
    "summary": "Matriks adalah susunan bilangan berbentuk persegi panjang menurut baris dan kolom. Perkalian dua matriks mensyaratkan jumlah kolom matriks pertama sama dengan jumlah baris matriks kedua.",
    "ytId": "XkY2DOUCWMU",
    "glossary": [
      {
        "term": "Ordo Matriks",
        "def": "Ukuran matriks yang dinyatakan dalam pasangan jumlah baris kali kolom (m × n)."
      },
      {
        "term": "Matriks Transpos",
        "def": "Matriks baru hasil pertukaran posisi elemen baris menjadi kolom."
      }
    ]
  },
  {
    "id": "alj-2",
    "course": "Aljabar Linear",
    "week": "Pekan 2",
    "title": "02. Sistem Persamaan Linear (SPL) & Eliminasi Gauss-Jordan",
    "cpmk": "CPMK-2: Penyelesaian SPL menggunakan Operasi Baris Elementer (OBE).",
    "summary": "SPL digunakan dalam analisis rangkaian listrik metode mesh dan simpul. Operasi Baris Elementer (OBE) mereduksi matriks diperbesar menjadi bentuk eselon baris tereduksi.",
    "ytId": "eDb6iugi6Hk",
    "glossary": [
      {
        "term": "Matriks Diperbesar",
        "def": "Gabungan matriks koefisien SPL dengan kolom konstanta di sisi kanan."
      },
      {
        "term": "Eselon Baris Tereduksi",
        "def": "Bentuk baku matriks hasil OBE dengan elemen utama bernilai 1."
      }
    ]
  },
  {
    "id": "kim-1",
    "course": "Kimia",
    "week": "Pekan 1",
    "title": "01. Struktur Atom, Elektron Valensi & Sifat Konduktor",
    "cpmk": "CPMK-1: Kaitan konfigurasi elektron dengan konduktor dan semikonduktor.",
    "summary": "Elektron pada kulit terluar (elektron valensi) menentukan daya hantar listrik bahan. Logam memiliki elektron valensi bebas sebagai konduktor, sedangkan silikon dan germanium menjadi dasar semikonduktor.",
    "ytId": "FSyAehMdpyI",
    "glossary": [
      {
        "term": "Elektron Valensi",
        "def": "Elektron pada tingkat energi terluar atom yang menentukan sifat ikatan dan konduktivitas."
      },
      {
        "term": "Semikonduktor",
        "def": "Material dengan konduktivitas di antara konduktor dan isolator (misalnya silikon)."
      }
    ]
  },
  {
    "id": "kim-2",
    "course": "Kimia",
    "week": "Pekan 2",
    "title": "02. Reaksi Redoks & Prinsip Kerja Baterai (Sel Volta)",
    "cpmk": "CPMK-2: Reaksi redoks spontan pada Sel Volta & pengisian ulang baterai.",
    "summary": "Sel Volta (seperti baterai lemon, Voltaic Pile, dan baterai primer) mengubah energi kimia dari reaksi redoks spontan logam Zn dan Cu menjadi energi listrik. Saat baterai sekunder diisi ulang (recharging), terjadi proses elektrolisis untuk membalikkan reaksi kimianya.",
    "ytId": "Q1_pZfslIkc",
    "glossary": [
      {
        "term": "Sel Volta",
        "def": "Sel elektrokimia yang menghasilkan arus listrik dari reaksi redoks spontan."
      },
      {
        "term": "Deret Volta",
        "def": "Urutan potensial elektroda logam untuk menentukan logam yang melepas atau menerima elektron."
      },
      {
        "term": "Elektrolisis",
        "def": "Penggunaan arus listrik eksternal untuk memaksa reaksi kimia tak-spontan saat mengisi ulang baterai."
      }
    ]
  },
  {
    "id": "pem-1",
    "course": "Pemrograman Dasar",
    "week": "Pekan 1",
    "title": "01. Algoritma, Diagram Alir (Flowchart) & Pseudocode",
    "cpmk": "CPMK-1: Perancangan langkah logis komputasi sebelum pengodean.",
    "summary": "Algoritma adalah urutan langkah logis terdefinisi untuk menyelesaikan masalah komputasi, yang divisualisasikan melalui flowchart atau ditulis dalam bentuk pseudocode.",
    "ytId": "6hfOvs8pY1k",
    "glossary": [
      {
        "term": "Flowchart",
        "def": "Bagan simbol geometris standar yang menggambarkan urutan proses dan keputusan program."
      },
      {
        "term": "Pseudocode",
        "def": "Deskripsi algoritma tingkat tinggi menyerupai kode program yang mudah dibaca manusia."
      }
    ]
  },
  {
    "id": "pem-2",
    "course": "Pemrograman Dasar",
    "week": "Pekan 2",
    "title": "02. Variabel, Tipe Data Primitif & Operator Python",
    "cpmk": "CPMK-2: Deklarasi variabel dan operasi aritmetika-logika di Python.",
    "summary": "Python menggunakan tipe data integer, float, string, dan boolean. Konversi tipe data (type casting) diperlukan saat mengolah masukan pengguna agar dapat dihitung secara matematis.",
    "ytId": "khKv-8q7YmY",
    "glossary": [
      {
        "term": "Type Casting",
        "def": "Pengubahan satu tipe data ke tipe data lain secara eksplisit, misalnya string ke float."
      },
      {
        "term": "Operator Logika",
        "def": "Penghubung ekspresi boolean seperti and, or, dan not."
      }
    ]
  },
  {
    "id": "eng-1",
    "course": "Basic English for International Communication (BEIC)",
    "week": "Pekan 1",
    "title": "01. Self-Introduction & Academic Presentation Expressions",
    "cpmk": "CPMK-1: Perkenalan diri akademik dan pembukaan presentasi formal.",
    "summary": "Komunikasi akademik bahasa Inggris menggunakan ragam formal (formal register) serta frasa penanda transisi (signposting language) agar alur presentasi mudah diikuti audiens.",
    "ytId": "Bg_tJvCA8zw",
    "glossary": [
      {
        "term": "Signposting Language",
        "def": "Frasa penanda transisi untuk mengarahkan pendengar antar-bagian presentasi."
      },
      {
        "term": "Formal Register",
        "def": "Ragam bahasa baku yang digunakan dalam lingkungan kampus dan dunia kerja."
      }
    ]
  },
  {
    "id": "eng-2",
    "course": "Basic English for International Communication (BEIC)",
    "week": "Pekan 2",
    "title": "02. Simple Present Tense for Technical Descriptions",
    "cpmk": "CPMK-2: Deskripsi fungsi perangkat kelistrikan dalam bahasa Inggris.",
    "summary": "Simple Present Tense digunakan untuk menjelaskan fakta ilmiah dan prinsip kerja alat kelistrikan yang bersifat tetap, dengan memperhatikan kesesuaian subjek dan kata kerja.",
    "ytId": "nvVdIJ0las0",
    "glossary": [
      {
        "term": "Subject-Verb Agreement",
        "def": "Kesesuaian tata bahasa antara subjek tunggal/jamak dengan bentuk kata kerjanya."
      },
      {
        "term": "Passive Voice",
        "def": "Kalimat pasif yang menonjolkan proses atau objek kerja dibandingkan pelakunya."
      }
    ]
  },
  {
    "id": "ind-1",
    "course": "Bahasa Indonesia",
    "week": "Pekan 1",
    "title": "01. Kaidah Ejaan Bahasa Indonesia (EYD Edisi V)",
    "cpmk": "CPMK-1: Penggunaan huruf kapital, huruf miring, tanda baca & kata baku.",
    "summary": "EYD Edisi V mengatur penulisan huruf miring untuk istilah asing yang belum diserap ke KBBI serta pemisahan kata depan (di, ke, dari) dari kata tempat.",
    "ytId": "GmUWu7cTjL0",
    "glossary": [
      {
        "term": "Laras Ilmiah",
        "def": "Ragam bahasa Indonesia baku yang lugas, objektif, dan bebas makna ganda."
      },
      {
        "term": "Kata Serapan",
        "def": "Kosakata bahasa asing/daerah yang telah disesuaikan ejaannya ke bahasa Indonesia."
      }
    ]
  },
  {
    "id": "ind-2",
    "course": "Bahasa Indonesia",
    "week": "Pekan 2",
    "title": "02. Penyusunan Kalimat Efektif & Paragraf Akademik",
    "cpmk": "CPMK-2: Kalimat efektif yang hemat kata, paralel, dan koheren.",
    "summary": "Kalimat efektif memiliki kejelasan subjek-predikat, keparalelan bentuk, dan bebas kata mubazir (pleonasme), sehingga membentuk paragraf akademik yang kohesif dan koheren.",
    "ytId": "f5tN3_aA9yQ",
    "glossary": [
      {
        "term": "Kohesi",
        "def": "Kepaduan hubungan bentuk antar-kalimat melalui kata hubung dan kata ganti."
      },
      {
        "term": "Koherensi",
        "def": "Kelogisan hubungan makna antar-gagasan dalam satu kesatuan paragraf."
      }
    ]
  },
  {
    "id": "pkn-1",
    "course": "Pendidikan Kewarganegaraan (PKn)",
    "week": "Pekan 1",
    "title": "01. Hakikat PKn dan Identitas Nasional di Era Digital",
    "cpmk": "CPMK-1: Urgensi PKn dalam membentuk karakter warga negara cerdas.",
    "summary": "Identitas nasional merupakan jati diri bangsa Indonesia yang bersumber dari nilai Pancasila, bahasa persatuan, dan kebinekaan budaya sebagai filter positif di era globalisasi teknologi.",
    "ytId": "13k0L7-F69Y",
    "glossary": [
      {
        "term": "Identitas Nasional",
        "def": "Karakter kolektif dan nilai budaya yang menjadi ciri khas suatu bangsa."
      },
      {
        "term": "Civic Virtue",
        "def": "Kebajikan kewarganegaraan berupa sikap mengutamakan kepentingan umum."
      }
    ]
  },
  {
    "id": "pkn-2",
    "course": "Pendidikan Kewarganegaraan (PKn)",
    "week": "Pekan 2",
    "title": "02. Konstitusi UUD NRI 1945 & Hak-Kewajiban Warga Negara",
    "cpmk": "CPMK-2: Keseimbangan pelaksanaan hak dan kewajiban konstitusional.",
    "summary": "UUD NRI 1945 menjamin hak asasi warga negara sekaligus menuntut pemenuhan kewajiban hukum dan sosial secara seimbang demi mewujudkan ketertiban umum.",
    "ytId": "p7pE3sY1w4w",
    "glossary": [
      {
        "term": "Konstitusionalisme",
        "def": "Paham pembatasan kekuasaan negara melalui hukum dasar untuk menjamin hak warga."
      },
      {
        "term": "Supremasi Hukum",
        "def": "Prinsip penempatan hukum pada posisi tertinggi bagi seluruh warga dan penyelenggara negara."
      }
    ]
  }
];

/* Topik cadangan (arsip 3 materi awal yang tidak diaktifkan pada mode uji coba 2 materi/matkul):
[
  {
    "id": "dte-3",
    "course": "Dasar Teknik Elektro",
    "week": "Pekan 3",
    "title": "03. Rangkaian Seri-Paralel Resistor & Pembagi Tegangan",
    "cpmk": "CPMK-2: Penyederhanaan jaringan resistor menjadi hambatan ekuivalen.",
    "summary": "Konfigurasi seri mengalirkan kuat arus yang sama pada setiap resistor dengan tegangan terbagi proporsional. Konfigurasi paralel memiliki beda potensial yang sama pada tiap cabang dengan arus terbagi berbanding terbalik terhadap nilai hambatannya.",
    "ytId": "7v3t3t0O2j8",
    "glossary": [
      {
        "term": "Hambatan Pengganti",
        "def": "Nilai resistansi tunggal yang menggantikan keseluruhan jaringan resistor tanpa mengubah arus sumber."
      },
      {
        "term": "Pembagi Tegangan",
        "def": "Rangkaian seri resistor yang menghasilkan tegangan keluaran sebesar fraksi dari tegangan masukan."
      }
    ]
  },
  {
    "id": "kal-3",
    "course": "Kalkulus Dasar",
    "week": "Pekan 3",
    "title": "03. Definisi Turunan (Diferensial) dan Aturan Rantai",
    "cpmk": "CPMK-3: Perhitungan laju perubahan sesaat dan fungsi komposisi.",
    "summary": "Turunan fungsi f'(x) menyatakan gradien garis singgung kurva sekaligus laju perubahan sesaat. Dalam teknik elektro, turunan memodelkan perubahan arus terhadap waktu pada induktor maupun tegangan pada kapasitor.",
    "ytId": "5yfh5cf4-0w",
    "glossary": [
      {
        "term": "Aturan Rantai",
        "def": "Teorema untuk menurunkan fungsi komposisi dengan mengalikan turunan fungsi luar dan fungsi dalam."
      },
      {
        "term": "Gradien Singgung",
        "def": "Kemiringan garis lurus yang menyentuh kurva fungsi tepat pada satu titik lokal."
      }
    ]
  },
  {
    "id": "fis-3",
    "course": "Fisika",
    "week": "Pekan 3",
    "title": "03. Hukum Gauss dan Fluks Listrik Permukaan Tertutup",
    "cpmk": "CPMK-2: Pemanfaatan simetri distribusi muatan menggunakan Hukum Gauss.",
    "summary": "Total fluks listrik yang menembus permukaan tertutup sembarang sebanding dengan jumlah muatan listrik neto yang dilingkupi permukaan tersebut.",
    "ytId": "q1-h43-4p2w",
    "glossary": [
      {
        "term": "Fluks Listrik",
        "def": "Banyaknya garis medan listrik yang menembus suatu luas permukaan secara tegak lurus."
      },
      {
        "term": "Permukaan Gauss",
        "def": "Permukaan khayal tertutup tiga dimensi yang mengikuti simetri distribusi muatan."
      }
    ]
  },
  {
    "id": "pem-3",
    "course": "Pemrograman Dasar",
    "week": "Pekan 3",
    "title": "03. Percabangan (If-Elif-Else) dan Perulangan (Loop)",
    "cpmk": "CPMK-3: Implementasi percabangan bersyarat dan iterasi program.",
    "summary": "Percabangan memilih blok kode berdasarkan kondisi True/False, sedangkan perulangan (for dan while) mengeksekusi instruksi berulang selama syarat terpenuhi.",
    "ytId": "DZwmZ8Usvnk",
    "glossary": [
      {
        "term": "Iterasi",
        "def": "Satu kali siklus eksekusi blok instruksi di dalam struktur perulangan."
      },
      {
        "term": "Indentasi",
        "def": "Spasi awal baris di Python untuk menandai cakupan blok kode."
      }
    ]
  }
]
*/
