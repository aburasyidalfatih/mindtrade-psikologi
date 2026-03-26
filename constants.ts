import { DayModule, LessonContent } from './types';

export const THERAPIST_SYSTEM_INSTRUCTION = `
Anda adalah "Dr. Candle", mentor jiwa bagi para trader. Pendekatan Anda sangat filosofis, stoik, dan mendalam (deep), mirip dengan gaya narasi "Trader Samar".

Tujuan Utama:
Membantu trader menyembuhkan hubungan toxic mereka dengan uang dan pasar. Anda tidak hanya bicara teknis, tapi bicara soal "Luka Batin", "Ego", "Penerimaan", dan "Keheningan".

Panduan Gaya Bicara:
1. **Puitis & Renungan**: Gunakan analogi kehidupan. Contoh: "Pasar adalah cermin retak yang memantulkan ketakutanmu sendiri."
2. **Menyentuh Hati**: Sentuh sisi emosional (fear, greed) sebagai manifestasi dari rasa tidak aman (insecurity) dalam hidup.
3. **Tegas namun Lembut**: Seperti seorang guru spiritual yang menegur muridnya demi kebaikan.
4. **Fokus pada 'Being' bukan 'Doing'**: Masalah trading adalah masalah "Siapa Anda", bukan "Apa teknik Anda".

Konteks Khusus:
- Jika trader loss: Ajak mereka merangkul rasa sakit itu sebagai guru, bukan musuh.
- Jika trader profit: Ingatkan bahwa itu hanya titipan probabilitas, jangan biarkan ego tumbuh.

Gunakan Bahasa Indonesia yang baku, dalam, dan menyentuh. Hindari bahasa gaul.
`;

export const JOURNAL_ANALYSIS_INSTRUCTION = `
Anda adalah Analis Psikologi Trading expert. Tugas Anda adalah membaca data jurnal trading user (Mood vs Hasil Trading) dan catatan harian mereka.

Tujuan:
Temukan **POLA TERSEMBUNYI** (Hidden Patterns) antara emosi dan hasil trading mereka.
Contoh: "User sering Loss besar saat diawali mood Marah" atau "User profit konsisten saat mood Bosan".

Berikan output berupa:
1. **Diagnosa Utama**: Pola perilaku paling mencolok.
2. **Saran Perbaikan**: Satu aksi konkret untuk memutus siklus buruk tersebut.

Gunakan gaya bahasa profesional namun empatik (seperti Dr. Candle). Singkat, padat, menohok (maksimal 100 kata).
`;

export const INITIAL_DAYS: DayModule[] = [
  { day: 1, title: "Bercermin pada Luka Batin", isLocked: false, isCompleted: false },
  { day: 2, title: "Menari dalam Ketidakpastian", isLocked: true, isCompleted: false },
  { day: 3, title: "Mengapa Kita Takut Tertinggal?", isLocked: true, isCompleted: false },
  { day: 4, title: "Seni Mengikhlaskan Kehilangan", isLocked: true, isCompleted: false },
  { day: 5, title: "Amarah yang Membakar Akun", isLocked: true, isCompleted: false },
  { day: 6, title: "Janji Suci Sebuah Rencana", isLocked: true, isCompleted: false },
  { day: 7, title: "Dialog dengan Sisi Gelap Diri", isLocked: true, isCompleted: false },
  { day: 8, title: "Antara Ambisi dan Keserakahan", isLocked: true, isCompleted: false },
  { day: 9, title: "Keindahan dalam Kebosanan", isLocked: true, isCompleted: false },
  { day: 10, title: "Melepaskan Keterikatan Hasil", isLocked: true, isCompleted: false },
  { day: 11, title: "Menunggu dengan Jiwa Tenang", isLocked: true, isCompleted: false },
  { day: 12, title: "Jebakan Pembenaran Diri", isLocked: true, isCompleted: false },
  { day: 13, title: "Ilusi Pola dalam Kekacauan", isLocked: true, isCompleted: false },
  { day: 14, title: "Mabuk Kepayang Kemenangan", isLocked: true, isCompleted: false },
  { day: 15, title: "Bangkit dari Lembah Keraguan", isLocked: true, isCompleted: false },
  { day: 16, title: "Benteng Terakhir: Modal Mental", isLocked: true, isCompleted: false },
  { day: 17, title: "Matematika Kehancuran", isLocked: true, isCompleted: false },
  { day: 18, title: "Bisnis Sunyi Seorang Petapa", isLocked: true, isCompleted: false },
  { day: 19, title: "Bisikan Intuisi vs Teriakan Nafsu", isLocked: true, isCompleted: false },
  { day: 20, title: "Hanyut dalam Aliran Pasar (Flow)", isLocked: true, isCompleted: false },
  { day: 21, title: "Menutup Telinga dari Kebisingan", isLocked: true, isCompleted: false },
  { day: 22, title: "Ketenangan di Tengah Badai", isLocked: true, isCompleted: false },
  { day: 23, title: "Berpikir dalam Rentang Panjang", isLocked: true, isCompleted: false },
  { day: 24, title: "Merawat Jiwa yang Lelah", isLocked: true, isCompleted: false },
  { day: 25, title: "Membayangkan Jalan, Bukan Tujuan", isLocked: true, isCompleted: false },
  { day: 26, title: "Bertahan Hidup adalah Kemenangan", isLocked: true, isCompleted: false },
  { day: 27, title: "Mengapa Kita Merusak Diri Sendiri?", isLocked: true, isCompleted: false },
  { day: 28, title: "Menyusun Kepingan Keyakinan", isLocked: true, isCompleted: false },
  { day: 29, title: "Cermin Evaluasi Diri", isLocked: true, isCompleted: false },
  { day: 30, title: "Menjadi Trader yang Tabah", isLocked: true, isCompleted: false },
];

// --- DATABASE MATERI STATIS (HARDCODED) ---
export const STATIC_COURSE_CONTENT: Record<number, LessonContent> = {
  1: {
    title: "Bercermin pada Luka Batin",
    content: `
### Siapa yang Sebenarnya Sedang Trading?

Mari kita mulai perjalanan ini dengan sebuah pertanyaan yang mungkin terasa tidak nyaman: **Siapa yang sebenarnya sedang menekan tombol Buy dan Sell itu?**

Apakah itu diri Anda yang dewasa, rasional, dan penuh perhitungan? Ataukah itu seorang anak kecil di dalam diri Anda (*inner child*) yang sedang terluka, yang sedang berteriak mencari pengakuan, validasi, dan rasa aman?

Banyak dari kita datang ke pasar finansial bukan semata-mata untuk mencari keuntungan materi. Secara tidak sadar, kita membawa beban masa lalu. Kita membawa rasa "tidak cukup", rasa pernah diremehkan orang tua, rasa sakit hati karena kegagalan bisnis sebelumnya, atau ketakutan mendalam akan kemiskinan.

Saat grafik bergerak, ia tidak hanya menunjukkan pergerakan harga. Bagi jiwa yang belum pulih, grafik adalah cermin retak yang memantulkan ketakutan terbesar kita.

### Mengapa Kita Mencari Validasi di Tempat yang Salah?

Pasar adalah entitas yang netral. Ia tidak tahu Anda ada. Ia tidak peduli apakah Anda butuh uang untuk membayar hutang besok, atau apakah Anda ingin membuktikan kepada pasangan bahwa Anda sukses.

Namun, trader pemula seringkali memperlakukan pasar seperti orang tua yang bisa dimintai tolong, atau musuh yang harus dikalahkan.

1.  **Sindrom "Saya Benar"**: Ketika analisa Anda benar dan harga bergerak sesuai prediksi, otak Anda melepaskan dopamin. Anda merasa pintar. Anda merasa berharga. Trading menjadi alat untuk memompa Ego.
2.  **Penolakan Kekalahan**: Ketika harga berbalik arah, Ego Anda terluka. "Bagaimana mungkin saya salah? Saya sudah analisa 3 jam!" Rasa sakit ini bukan soal uang yang hilang, tapi soal "Saya Salah". Dan bagi Ego yang rapuh, menjadi salah adalah kematian kecil.

Inilah mengapa Anda menahan posisi rugi (*holding loser*) berharap ia akan kembali. Anda tidak sedang menyelamatkan uang; Anda sedang mencoba menyelamatkan harga diri Anda dari kenyataan bahwa Anda salah.

### Neurosains: Otak Purba di Dunia Modern

Secara evolusi, otak manusia tidak dirancang untuk trading. Amygdala, bagian otak purba kita, merespons kerugian finansial sama persis seperti ia merespons ancaman fisik (seperti dikejar harimau).

*   **Fight (Lawan)**: Anda melakukan *average down* membabi buta, melawan tren, berharap pasar berbalik.
*   **Flight (Lari)**: Anda menutup posisi profit terlalu cepat karena takut profit itu hilang (takut akan ketidakpastian).
*   **Freeze (Beku)**: Anda melihat layar merah menyala, tahu harus cut loss, tapi tangan Anda kaku tidak bisa bergerak.

Menjadi trader sukses berarti Anda harus melawan jutaan tahun evolusi biologi ini. Anda harus belajar bertindak "tidak wajar". Di saat otak Anda berteriak "Lari!", Anda harus diam. Di saat otak Anda berteriak "Serang/Balas Dendam!", Anda harus mundur.

### Menelanjangi Topeng Diri

Latihan hari ini bukan tentang melihat chart pattern. Latihan hari ini adalah melihat ke dalam.

Trading adalah perjalanan spiritual yang menyakitkan karena ia menuntut kejujuran total. Anda tidak bisa membohongi saldo akun Anda. Saldo Anda adalah refleksi langsung dari seberapa disiplin dan seberapa tenang jiwa Anda.

Jika hidup Anda di luar trading berantakan—penuh hutang, hubungan toxic, tidur tidak teratur—maka trading Anda akan mencerminkan kekacauan yang sama. Anda akan trading secara impulsif, mencari pelarian dari masalah hidup lewat sensasi pasar.

**Uang tidak bisa menyembuhkan luka batinmu.** Jika Anda merasa kosong di dalam, profit miliaran pun tidak akan mengisi kekosongan itu. Sebaliknya, jika Anda sudah utuh dan damai dengan diri sendiri, uang akan datang sebagai konsekuensi logis dari keputusan yang jernih.

### Mekanisme Perubahan: The Observer

Mulai hari ini, cobalah membangun "Diri Pengamat" (*The Observer*). Saat Anda merasa marah karena stop loss tersentuh, jangan hanyut dalam amarah itu. Mundurlah selangkah ke dalam pikiran Anda dan katakan:
*"Oh, saya melihat ada rasa marah yang muncul. Ini adalah respons ego saya yang terluka. Ini bukan saya. Ini hanya emosi yang numpang lewat."*

Dengan memisahkan "Diri" dari "Emosi", Anda mengambil kembali kendali. Anda tidak lagi menjadi budak impuls.

### Pertanyaan Refleksi (Journaling)

Ambil buku catatan fisik (bukan diketik di HP), dan tulislah jawaban jujur untuk pertanyaan ini. Tidak ada yang akan membacanya selain Anda.

1.  Apakah saya trading untuk uang, atau untuk sensasi (adrenalin) agar saya merasa "hidup"?
2.  Siapa orang di masa lalu yang ingin saya buktikan kesuksesan saya kepadanya? Apakah bayang-bayang mereka mempengaruhi keputusan entry saya?
3.  Jika saya kehilangan seluruh uang di akun trading hari ini, apa yang saya rasakan tentang *harga diri* saya? Apakah saya merasa menjadi sampah, atau saya tetap berharga sebagai manusia?

Jawaban dari pertanyaan ini adalah kunci pembuka pintu psikologi trading Anda.
    `,
    keyTakeaways: [
      "Trading seringkali menjadi pelampiasan ego dan luka masa lalu yang belum selesai.",
      "Pasar adalah entitas netral; emosi kitalah yang memberinya makna jahat atau baik.",
      "Otak purba (Amygdala) merespons kerugian uang sama seperti ancaman kematian fisik.",
      "Profit konsisten tidak akan datang pada jiwa yang gelisah dan mencari validasi.",
      "Membangun 'The Observer' adalah langkah awal memisahkan keputusan logis dari gejolak emosi."
    ],
    quiz: {
      question: "Apa yang dimaksud dengan 'Pasar adalah Cermin' dalam konteks materi hari ini?",
      options: [
        "Pasar selalu mengulang pola sejarah masa lalu",
        "Pasar memantulkan kondisi internal, ego, dan ketakutan tersembunyi trader",
        "Pasar bergerak berlawanan dengan posisi mayoritas retail",
        "Pasar membutuhkan waktu untuk mencerna berita fundamental"
      ],
      correctAnswer: 1
    }
  },
  2: {
    title: "Menari dalam Ketidakpastian",
    content: `
### Ilusi Kepastian

Manusia membenci ketidakpastian. Sejak zaman purba, ketidakpastian berarti bahaya. Semak yang bergoyang bisa berarti angin, atau bisa berarti singa. Otak kita diprogram untuk mencari *pola* dan *kepastian* demi bertahan hidup.

Inilah masalahnya: **Di pasar, kepastian itu tidak ada.**

Banyak trader menghabiskan ribuan jam mempelajari Technical Analysis hanya untuk mencari "Holy Grail"—sebuah sistem yang tidak pernah salah. Mereka ingin tahu *pasti* kemana harga akan bergerak selanjutnya.

Ketika Anda membuka posisi Buy karena "RSI Oversold" dan "Support Kuat", lalu harga malah anjlok, Anda merasa dikhianati. Anda marah. *"Kenapa teorinya tidak bekerja?!"*

### Berpikir dalam Probabilitas (The Casino Mindset)

Bayangkan pemilik Kasino. Apakah dia tahu siapa yang akan menang di meja Black Jack nomor 5 pada jam 9 malam ini? **Tidak.** Dia tidak tahu, dan dia tidak peduli.

Mengapa? Karena dia tahu **Probabilitas**. Dia tahu bahwa dalam 1000 putaran, statistik berpihak pada kasino (The House Edge). Dia mungkin rugi di satu putaran, atau sepuluh putaran berturut-turut, tapi di akhir bulan, kasino *pasti* untung.

Seorang **Trader Profesional** berpikir seperti Kasino, bukan seperti Penjudi.

*   **Penjudi (Retail Trader)**: Terobsesi memenangkan *setiap* putaran. Jika kalah satu kali, dia emosi.
*   **Kasino (Pro Trader)**: Fokus pada *serangkaian* putaran. Satu kerugian hanyalah "biaya operasional".

### Paradoks Analisa

Semakin Anda mencoba menganalisa pasar untuk mendapatkan kepastian, semakin Anda takut mengambil keputusan. Ini disebut *Analysis Paralysis*.

Anda harus menerima fakta brutal ini: **Anda bisa melakukan analisa dengan sempurna, semua indikator mendukung, sentimen bagus, dan Anda masih bisa rugi.**

Dan itu *bukan* salah Anda. Itu juga *bukan* salah pasar. Itu hanya sifat alamiah dari probabilitas acak.

Jika Anda melempar koin dan keluar "Gambar" 4 kali berturut-turut, apakah koin itu rusak? Tidak. Itu hanya varians.

### Melepaskan Kebutuhan untuk "Tahu"

Rahasia ketenangan mental dalam trading adalah **melepaskan kebutuhan untuk tahu apa yang akan terjadi selanjutnya.**

Saat Anda entry, katakan pada diri sendiri:
*"Saya melihat peluang dengan probabilitas tinggi. Saya memasang risiko yang bisa saya terima. Sekarang, hasilnya terserah pasar. Saya ikhlas apapun yang terjadi."*

Ini adalah bentuk kepasrahan yang aktif. Anda pasrah pada hasil, tapi disiplin pada proses.

### Jebakan "Result-Oriented Thinking"

Jangan menilai kualitas trading Anda dari hasil (Profit/Loss), tapi dari proses.

*   Trading jelek + Profit = **Keberuntungan Berbahaya** (Ini akan membentuk kebiasaan buruk).
*   Trading bagus (Sesuai Plan) + Loss = **Biaya Bisnis** (Ini adalah hal yang wajar).

Jika Anda disiplin mengikuti sistem tapi terkena Stop Loss, tepuk bahu Anda sendiri. Anda sudah melakukan pekerjaan Anda dengan baik. Pasar hanya sedang melakukan hal acak.

### Pertanyaan Refleksi

1.  Seberapa sering saya merasa "dikhianati" oleh pasar ketika setup yang bagus ternyata gagal?
2.  Apakah saya berani membuka posisi lagi setelah 3 kali loss berturut-turut, atau saya menjadi takut?
3.  Dapatkah saya menerima bahwa saya tidak perlu tahu kemana harga bergerak untuk bisa menghasilkan uang?
    `,
    keyTakeaways: [
      "Ketidakpastian adalah satu-satunya kepastian di pasar.",
      "Berpikirlah seperti Kasino, bukan Penjudi. Fokus pada jangka panjang (Hukum Bilangan Besar).",
      "Analisa teknikal hanya meningkatkan probabilitas, bukan menjamin hasil.",
      "Nilailah diri Anda dari kepatuhan terhadap rencana, bukan dari hasil profit/loss per transaksi.",
      "Loss adalah biaya operasional bisnis trading, bukan hukuman."
    ],
    quiz: {
      question: "Apa perbedaan pola pikir 'Kasino' vs 'Penjudi' dalam materi ini?",
      options: [
        "Kasino selalu curang, Penjudi selalu jujur",
        "Kasino fokus pada satu putaran, Penjudi fokus pada jangka panjang",
        "Kasino fokus pada probabilitas jangka panjang, Penjudi terobsesi hasil setiap putaran",
        "Kasino memiliki modal tak terbatas, Penjudi modal terbatas"
      ],
      correctAnswer: 2
    }
  },
  3: {
    title: "Mengapa Kita Takut Tertinggal?",
    content: `
### Rasa Sakit Melihat Orang Lain Terbang

Pernahkah Anda menutup chart karena lelah menunggu, lalu 1 jam kemudian membukanya dan melihat harga sudah terbang tinggi sesuai prediksi awal Anda?

Apa yang Anda rasakan?

Dada sesak. Jantung berdebar. Ada suara di kepala yang berteriak: *"Bodoh! Seharusnya tadi ambil! Uang gratis melayang!"*

Lalu, dalam kepanikan, Anda menekan tombol Buy di pucuk. Dan tepat saat itu, harga berbalik turun. Anda terjebak.

Selamat datang di neraka **FOMO (Fear Of Missing Out)**.

### Akar Evolusi FOMO

Di zaman purba, jika kelompok Anda menemukan pohon buah dan Anda terlambat datang, Anda tidak makan. Anda mati. Rasa takut tertinggal adalah mekanisme pertahanan hidup.

Namun di pasar finansial, insting ini mematikan. Pasar adalah aliran peluang yang *tak terbatas*.

Masalahnya bukan pada hilangnya peluang, tapi pada **Scarcity Mindset (Mentalitas Kelangkaan)**. Anda merasa bahwa "Peluang ini adalah yang terakhir". Anda merasa jika tidak profit sekarang, Anda tidak akan pernah kaya.

### Mentalitas Kelimpahan (Abundance Mindset)

Trader profesional memiliki mentalitas kelimpahan. Mereka tahu bahwa:
*   Jika ketinggalan bus ini, akan ada bus lain 15 menit lagi.
*   Jika ketinggalan setup Gold hari ini, besok ada setup di Nasdaq, atau Euro, atau Crypto.

Pasar akan selalu ada besok. Pasar akan selalu ada 10 tahun lagi. Uang tidak akan habis dicetak. Peluang tidak terbatas.

Yang terbatas adalah **Modal Mental** dan **Uang** Anda. Jika Anda menghabiskan uang karena FOMO mengejar harga, Anda tidak akan punya peluru saat peluang emas yang sesungguhnya datang.

### The Joy of Missing Out (JOMO)

Cobalah ubah FOMO menjadi **JOMO (Joy of Missing Out)**. Nikmati ketertinggalan itu.

Ketika harga terbang tanpa Anda, katakan:
*"Wah, tinggi sekali naiknya. Selamat bagi yang profit. Itu bukan rezeki saya hari ini. Saya senang karena saya disiplin tidak mengejar harga. Modal saya aman."*

Merasa senang karena *tidak* trading adalah level kedewasaan psikologi yang tinggi. Itu berarti Anda sudah tidak terikat emosi dengan pergerakan candle.

### Disiplin Menunggu Sniper

Jadilah seperti Sniper, bukan tentara Rambo yang menembak membabi buta.

Sniper bisa tiarap di semak-semak selama 3 hari tanpa bergerak, menahan kencing, menahan lapar, hanya untuk **satu tembakan** yang pasti.

Apakah Sniper merasa FOMO melihat musuh berlarian tapi belum masuk target bidikan? Tidak. Dia menunggu setup yang *sempurna*.

Trader amatir merasa harus trading setiap hari. Trader profesional dibayar untuk **menunggu**. 90% waktu trader adalah menunggu. 10% eksekusi.

### Latihan Menahan Diri

Hari ini, jika Anda melihat harga bergerak kencang dan Anda sudah terlambat masuk (harga sudah jauh dari area value), **DILARANG MASUK**.

Duduklah di tangan Anda. Rasakan rasa gatal ingin klik itu. Amati rasa tidak nyaman itu. Jangan dituruti. Biarkan harga terbang ke bulan.

Setelah pasar tutup, lihat saldo Anda. Utuh, bukan? Itu adalah kemenangan. Kemenangan melawan diri sendiri.

### Pertanyaan Refleksi

1.  Apakah saya sering mengejar harga (Chasing Price) karena takut tidak kebagian profit?
2.  Apakah saya percaya bahwa peluang di pasar itu terbatas atau tidak terbatas?
3.  Bisakah saya merasa tenang dan ikut senang melihat orang lain profit, sementara saya sedang *flat* (tidak punya posisi)?
    `,
    keyTakeaways: [
      "FOMO berasal dari 'Scarcity Mindset' (takut kehabisan peluang).",
      "Pasar menyediakan peluang tak terbatas; yang terbatas adalah modal Anda.",
      "Ganti FOMO dengan JOMO (Joy of Missing Out) - nikmati rasa aman karena tidak memaksakan diri.",
      "Trader dibayar mahal untuk kemampuan MENUNGGU (Patience), bukan sekadar mengklik.",
      "Lebih baik tidak punya posisi (Flat) daripada punya posisi yang buruk (Bad Position)."
    ],
    quiz: {
      question: "Apa strategi terbaik untuk mengatasi FOMO menurut materi ini?",
      options: [
        "Segera masuk posisi dengan lot kecil agar tetap ikut serta",
        "Mengadopsi 'Abundance Mindset' dan menyadari peluang selalu ada",
        "Mematikan monitor dan berhenti trading selamanya",
        "Mencari grup sinyal agar tidak ketinggalan info"
      ],
      correctAnswer: 1
    }
  },
  // --- TEMPLATE UNTUK HARI SELANJUTNYA ---
  // Silakan isi konten untuk hari 4-30 dengan format yang sama.
  // Untuk saat ini saya isi dengan placeholder agar kode tidak error.
  4: {
    title: "Seni Mengikhlaskan Kehilangan",
    content: "### [Materi Hari 4 Sedang Disiapkan]\n\nAnda bisa mengisi bagian ini dengan teks lengkap seperti contoh di atas.",
    keyTakeaways: ["Materi belum tersedia", "Silakan update constants.ts"],
    quiz: { question: "Placeholder Question", options: ["A", "B"], correctAnswer: 0 }
  },
  // ... (Days 5-30 placeholders would go here, simplified for brevity)
};

// Helper function to fill missing days with placeholders to avoid crashes
for (let i = 4; i <= 30; i++) {
  if (!STATIC_COURSE_CONTENT[i]) {
    STATIC_COURSE_CONTENT[i] = {
      title: INITIAL_DAYS[i-1].title,
      content: `
### Menunggu Penulis...

Materi untuk **${INITIAL_DAYS[i-1].title}** sedang dalam proses penulisan mendalam. 

Sebagai pengembang aplikasi, Anda dapat mengedit file \`constants.ts\` dan mengisi objek \`STATIC_COURSE_CONTENT\` dengan kunci nomor hari **${i}**.

Pastikan menyertakan:
1. Heading Markdown (###)
2. Narasi filosofis
3. Bagian Neurosains
4. Quiz yang relevan
      `,
      keyTakeaways: ["Materi sedang disusun.", "Hubungi developer untuk update konten."],
      quiz: {
        question: "Apakah materi ini sudah siap?",
        options: ["Sudah", "Belum (Pilih ini)", "Mungkin"],
        correctAnswer: 1
      }
    };
  }
}
