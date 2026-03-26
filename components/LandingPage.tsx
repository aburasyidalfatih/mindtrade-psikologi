import React, { useState } from 'react';
import { BrainCircuit, ArrowRight, XCircle, CheckCircle, Lock, Sparkles, TrendingDown, ShieldAlert, Zap, BookOpen, Gift, ChevronDown, ChevronUp, UserCheck, Search, Clock, Trophy, CircleHelp, BookText, AlertTriangle, Shield, CheckSquare, Dices, Hourglass } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  const [showAllCurriculum, setShowAllCurriculum] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleBuy = () => {
    window.open('http://lynk.id/kelasmaster/e8gv5m7lq083', '_blank');
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const curriculumPhase1 = [
    { day: 1, title: "Bercermin pada Luka Batin", desc: "Mengapa chart hanyalah cermin dari trauma masa kecilmu? Bongkar akar masalahnya." },
    { day: 2, title: "Menari dalam Ketidakpastian", desc: "Berhenti mencari kepastian. Mulai berpikir seperti pemilik Kasino, bukan penjudi." },
    { day: 3, title: "Mengapa Kita Takut Tertinggal?", desc: "Mengubah FOMO (Fear of Missing Out) menjadi JOMO (Joy of Missing Out)." },
    { day: 4, title: "Seni Mengikhlaskan Kehilangan", desc: "Teknik kuno Stoic untuk menerima Loss tanpa rasa sakit sedikitpun." },
    { day: 5, title: "Amarah yang Membakar Akun", desc: "Membedah anatomi 'Revenge Trading' dan cara mematikan pemicunya dalam 5 detik." },
    { day: 6, title: "Janji Suci Sebuah Rencana", desc: "Mengapa trading plan selalu dilanggar? Rahasia disiplin yang tidak diajarkan mentor teknikal." },
    { day: 7, title: "Dialog dengan Sisi Gelap Diri", desc: "Bertemu 'Shadow Self' Anda: Si perusak yang diam-diam ingin Anda bangkrut." },
    { day: 8, title: "Antara Ambisi dan Keserakahan", desc: "Garis tipis antara target profit yang sehat dan nafsu yang mematikan." },
    { day: 9, title: "Keindahan dalam Kebosanan", desc: "Trader pro itu membosankan. Jika tradingmu seru, berarti kamu sedang berjudi." },
    { day: 10, title: "Melepaskan Keterikatan Hasil", desc: "Paradoks profit: Semakin Anda tidak peduli uangnya, semakin uang itu datang." },
  ];

  const curriculumPhase2 = [
    { day: 11, title: "Menunggu dengan Jiwa Tenang", desc: "Seni menjadi Sniper. Bagaimana cara duduk diam 3 jam tanpa gatal klik mouse." },
    { day: 12, title: "Jebakan Pembenaran Diri", desc: "Mendeteksi bias otak saat Anda mencari alasan untuk menahan posisi minus (Holding Loser)." },
    { day: 13, title: "Ilusi Pola dalam Kekacauan", desc: "Apakah itu Head & Shoulders atau hanya imajinasi Anda? Membedakan fakta vs harapan." },
    { day: 14, title: "Mabuk Kepayang Kemenangan", desc: "Bahaya laten 'Euphoria' setelah Big Win yang biasanya diikuti kehancuran akun." },
    { day: 15, title: "Bangkit dari Lembah Keraguan", desc: "Protokol mental saat Anda mengalami 5x Loss berturut-turut (Losing Streak)." },
    { day: 16, title: "Benteng Terakhir: Modal Mental", desc: "Uang bisa dicari, tapi jika mental habis, game over. Cara menjaga 'Psychological Capital'." },
    { day: 17, title: "Matematika Kehancuran", desc: "Simulasi nyata bagaimana satu kesalahan emosi bisa menghapus profit setahun." },
    { day: 18, title: "Bisnis Sunyi Seorang Petapa", desc: "Menghilangkan kebisingan grup sinyal dan berita. Menemukan suaramu sendiri." },
    { day: 19, title: "Bisikan Intuisi vs Teriakan Nafsu", desc: "Cara membedakan 'Feeling' trader berpengalaman vs 'Nafsu' penjudi pemula." },
    { day: 20, title: "Hanyut dalam Aliran Pasar (Flow)", desc: "Mencapai 'Zone State' dimana trading terasa mudah, tanpa beban, dan mengalir." },
  ];

  const curriculumPhase3 = [
    { day: 21, title: "Menutup Telinga dari Kebisingan", desc: "Puasa media sosial dan grup saham. Detoksifikasi dopamine otak." },
    { day: 22, title: "Ketenangan di Tengah Badai", desc: "Teknik bernapas Navy SEALs saat market crash atau news high impact." },
    { day: 23, title: "Berpikir dalam Rentang Panjang", desc: "Mengubah horizon waktu dari 'Profit Hari Ini' menjadi 'Kekayaan 10 Tahun'." },
    { day: 24, title: "Merawat Jiwa yang Lelah", desc: "Self-care untuk trader. Mengapa gym dan tidur lebih penting dari indikator RSI." },
    { day: 25, title: "Membayangkan Jalan, Bukan Tujuan", desc: "Visualisasi proses eksekusi, bukan visualisasi mobil mewah." },
    { day: 26, title: "Bertahan Hidup adalah Kemenangan", desc: "Mindset Survivor: Fokus utama adalah melindungi modal, profit adalah bonus." },
    { day: 27, title: "Mengapa Kita Merusak Diri Sendiri?", desc: "Self-Sabotage: Mengapa kita sering Cut Profit cepat tapi tahan Loss lama?" },
    { day: 28, title: "Menyusun Kepingan Keyakinan", desc: "Membangun ulang 'Self-Trust' setelah sering melanggar aturan sendiri." },
    { day: 29, title: "Cermin Evaluasi Diri", desc: "Cara melakukan audit psikologi bulanan. Menjadi pelatih bagi diri sendiri." },
    { day: 30, title: "Menjadi Trader yang Tabah", desc: "Wisuda Mental. Menjadi manusia yang tidak tergoyahkan oleh hijau atau merahnya candle." },
  ];

  const bonusFeatures = [
    {
      title: "Dr. Candle AI Mentor",
      desc: "Psikolog trading pribadi 24/7. Curhat loss, tanya solusi mental, tanpa dihakimi.",
      val: "Rp 5.000.000/thn",
      icon: BrainCircuit,
      color: "text-indigo-400",
      border: "border-indigo-500/30",
      bg: "bg-indigo-900/20"
    },
    {
      title: "Smart Journal Analyzer",
      desc: "AI membaca jurnal Anda dan mendeteksi 'Pola Emosi' tersembunyi penyebab loss.",
      val: "Rp 1.500.000",
      icon: BookText,
      color: "text-emerald-400",
      border: "border-emerald-500/30",
      bg: "bg-emerald-900/20"
    },
    {
      title: "SOS Panic Button",
      desc: "Tombol darurat saat mau Revenge Trade. Panduan pernapasan & realita instan.",
      val: "Rp 500.000",
      icon: AlertTriangle,
      color: "text-red-400",
      border: "border-red-500/30",
      bg: "bg-red-900/20"
    },
    {
      title: "Ritual Pre-Trade",
      desc: "Checklist kesiapan fisik & mental sebelum entry. Jangan perang tanpa senjata.",
      val: "Rp 300.000",
      icon: CheckSquare,
      color: "text-blue-400",
      border: "border-blue-500/30",
      bg: "bg-blue-900/20"
    },
    {
      title: "Iron Rules Guardian",
      desc: "Konstitusi trading Anda. Pengingat visual hukum besi yang tak boleh dilanggar.",
      val: "Rp 300.000",
      icon: Shield,
      color: "text-yellow-400",
      border: "border-yellow-500/30",
      bg: "bg-yellow-900/20"
    },
    {
      title: "Simulator Probabilitas",
      desc: "Simulasi matematika koin untuk membuktikan bahwa losing streak itu wajar.",
      val: "Rp 250.000",
      icon: Dices,
      color: "text-purple-400",
      border: "border-purple-500/30",
      bg: "bg-purple-900/20"
    },
    {
      title: "Kapsul Waktu",
      desc: "Kirim pesan ke masa depan. Ingatkan diri agar tidak sombong saat profit.",
      val: "Rp 250.000",
      icon: Hourglass,
      color: "text-teal-400",
      border: "border-teal-500/30",
      bg: "bg-teal-900/20"
    }
  ];

  const faqData = [
    {
      q: "Apakah ini Grup Sinyal / Rekomendasi Saham?",
      a: "BUKAN. MindTrade adalah platform edukasi psikologi dan tools manajemen emosi. Kami tidak memberikan sinyal Buy/Sell. Kami memperbaiki 'Sistem Operasi' (Otak) Anda agar bisa menghasilkan profit dengan strategi apapun yang Anda pakai saat ini."
    },
    {
      q: "Saya masih pemula (Newbie), apakah cocok?",
      a: "Sangat cocok. Justru pemula yang belajar psikologi sejak awal akan menghemat puluhan juta rupiah dari kerugian yang tidak perlu (biaya belajar pasar). Jangan tunggu bangkrut atau trauma dulu baru belajar mental."
    },
    {
      q: "Apakah ada biaya bulanan untuk Dr. Candle AI?",
      a: "TIDAK ADA. Jika Anda mengambil promo hari ini, Anda mendapatkan akses Lifetime (Seumur Hidup) ke AI Mentor, Jurnal, dan semua fitur lainnya tanpa biaya langganan tambahan sepeserpun."
    },
    {
      q: "Strategi trading apa yang diajarkan?",
      a: "Kami fokus 100% pada Psikologi dan Manajemen Risiko. Materi ini bisa diterapkan untuk scalping, swing trading, saham, crypto, forex, hingga futures. Strategi teknikal Anda boleh apa saja, tapi mentalnya pakai MindTrade."
    },
    {
      q: "Bagaimana cara akses setelah pembayaran?",
      a: "Otomatis. Setelah pembayaran sukses, Anda akan mendapatkan email berisi Link Akses Khusus. Cukup klik dan Anda langsung masuk ke Dashboard Member Area (Web App ini) untuk mulai belajar."
    },
    {
      q: "Apakah ada garansi uang kembali?",
      a: "Ya. Kami memberikan Garansi 7 Hari Uang Kembali jika Anda merasa materi kami tidak memberikan insight baru atau tidak bermanfaat sama sekali bagi trading Anda. Cukup kirim email, uang kembali."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-trading-accent selection:text-white overflow-x-hidden">
      
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-8 h-8 text-trading-accent" />
            <span className="font-bold text-xl text-white tracking-tight">MindTrade AI</span>
          </div>
          <button 
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-slate-900 bg-trading-gold hover:bg-yellow-400 font-bold text-sm transition-colors border border-yellow-500 px-5 py-2.5 rounded-full shadow-[0_0_15px_rgba(251,191,36,0.3)]"
          >
            Beli Sekarang
          </button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-40 pb-20 md:pt-52 md:pb-32 px-6 text-center">
        {/* Abstract Background Element */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-600/20 rounded-full blur-[120px] -z-10 opacity-50"></div>
        
        <div className="max-w-5xl mx-auto animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-700 text-trading-gold text-xs font-bold uppercase tracking-wider mb-8 shadow-xl">
            <Sparkles className="w-4 h-4" />
            E-Course Psikologi Trading Terlengkap
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight font-serif tracking-tight">
            30 Hari Mengubah Mental Penjudi<br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-trading-accent to-purple-400 block mt-2">
              Menjadi Trader Profesional
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed px-4">
            Ini bukan sekadar ebook motivasi. Ini adalah <strong>Program Restrukturisasi Otak</strong> step-by-step. 
            Hentikan kebiasaan <em>Deposit-Profit-MC</em> Anda dalam 30 hari, atau jangan trading sama sekali.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <button 
              onClick={handleBuy}
              className="w-full sm:w-auto px-8 py-4 bg-trading-accent hover:bg-blue-600 text-white rounded-full font-bold text-lg shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:shadow-[0_0_50px_rgba(59,130,246,0.6)] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Lihat Materi Lengkap <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-slate-700 hover:bg-slate-800 text-slate-300 rounded-full font-bold text-lg transition-all"
            >
              Pelajari Silabus
            </button>
          </div>
        </div>
      </section>

      {/* --- PAIN POINTS (QUALIFY) --- */}
      <section className="py-24 bg-slate-900 border-y border-slate-800">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 font-serif">Apakah Anda Lelah dengan Pola Ini?</h2>
          <div className="grid md:grid-cols-3 gap-8">
             <div className="p-8 bg-slate-950 rounded-2xl border border-red-900/30 hover:border-red-500/30 transition-colors shadow-lg">
                <div className="w-16 h-16 bg-red-900/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingDown className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-red-200 font-bold text-xl mb-4">Profit Seminggu, Ludes Sehari</h3>
                <p className="text-slate-500 leading-relaxed">Anda bisa profit konsisten berhari-hari, tapi satu hari "gila" menghancurkan semua jerih payah itu.</p>
             </div>
             <div className="p-8 bg-slate-950 rounded-2xl border border-red-900/30 hover:border-red-500/30 transition-colors shadow-lg">
                <div className="w-16 h-16 bg-red-900/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <XCircle className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-red-200 font-bold text-xl mb-4">Entry Pucuk (FOMO)</h3>
                <p className="text-slate-500 leading-relaxed">Selalu merasa harus masuk pasar. Takut ketinggalan kereta, akhirnya nyangkut di pucuk harga.</p>
             </div>
             <div className="p-8 bg-slate-950 rounded-2xl border border-red-900/30 hover:border-red-500/30 transition-colors shadow-lg">
                <div className="w-16 h-16 bg-red-900/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ShieldAlert className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-red-200 font-bold text-xl mb-4">Takut Eksekusi</h3>
                <p className="text-slate-500 leading-relaxed">Analisa sudah benar, tapi tangan gemetar tidak berani klik karena trauma kerugian masa lalu.</p>
             </div>
          </div>
        </div>
      </section>

      {/* --- THE CORE PRODUCT (30 DAYS CURRICULUM) --- */}
      <section id="curriculum" className="py-24 px-6 relative bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-trading-accent font-bold tracking-widest uppercase text-sm bg-trading-accent/10 px-3 py-1 rounded">Produk Utama</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-serif mt-6">Kurikulum Mental Baja</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
              30 Materi yang disusun secara psikologis untuk membongkar, membersihkan, dan membangun ulang mindset trading Anda dari nol.
            </p>
          </div>

          <div className="space-y-16">
            {/* Phase 1 */}
            <div>
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-8">
                <span className="bg-blue-500/20 text-blue-400 px-4 py-1.5 rounded-full text-sm font-bold border border-blue-500/30">FASE 1</span>
                <h3 className="text-2xl font-bold text-white">Detoksifikasi Luka Batin (Hari 1-10)</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {curriculumPhase1.map((item) => (
                  <div key={item.day} className="flex gap-5 p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-trading-accent/50 transition-all hover:shadow-lg hover:bg-slate-900/80">
                    <div className="flex-shrink-0 w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center font-bold text-slate-500 text-lg border border-slate-700">
                      {item.day}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                      <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Toggle Button for More */}
            {!showAllCurriculum && (
              <div className="text-center py-8 relative">
                 <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-transparent to-slate-950 -mt-32 pointer-events-none"></div>
                 <button 
                  onClick={() => setShowAllCurriculum(true)}
                  className="relative z-10 bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-full font-bold border border-slate-600 flex items-center gap-2 mx-auto transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                 >
                   Buka Kurikulum Fase 2 & 3 <ChevronDown className="w-5 h-5" />
                 </button>
              </div>
            )}

            {/* Hidden Phases */}
            {showAllCurriculum && (
              <div className="space-y-16 animate-fade-in-up">
                {/* Phase 2 */}
                <div>
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-8">
                    <span className="bg-purple-500/20 text-purple-400 px-4 py-1.5 rounded-full text-sm font-bold border border-purple-500/30">FASE 2</span>
                    <h3 className="text-2xl font-bold text-white">Membangun Disiplin Besi (Hari 11-20)</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    {curriculumPhase2.map((item) => (
                      <div key={item.day} className="flex gap-5 p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-purple-500/50 transition-all hover:shadow-lg hover:bg-slate-900/80">
                        <div className="flex-shrink-0 w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center font-bold text-slate-500 text-lg border border-slate-700">
                          {item.day}
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                          <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Phase 3 */}
                <div>
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-8">
                    <span className="bg-emerald-500/20 text-emerald-400 px-4 py-1.5 rounded-full text-sm font-bold border border-emerald-500/30">FASE 3</span>
                    <h3 className="text-2xl font-bold text-white">Mastering The Zone (Hari 21-30)</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    {curriculumPhase3.map((item) => (
                      <div key={item.day} className="flex gap-5 p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all hover:shadow-lg hover:bg-slate-900/80">
                        <div className="flex-shrink-0 w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center font-bold text-slate-500 text-lg border border-slate-700">
                          {item.day}
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                          <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                 <div className="text-center pt-12">
                   <button 
                    onClick={() => setShowAllCurriculum(false)}
                    className="text-slate-500 hover:text-white flex items-center gap-2 mx-auto px-6 py-3 rounded-full hover:bg-slate-900 transition-colors"
                   >
                     Tutup Kurikulum <ChevronUp className="w-4 h-4" />
                   </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* --- WHO IS THIS FOR? (TARGET AUDIENCE) --- */}
      <section className="py-24 bg-gradient-to-b from-slate-950 to-indigo-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-serif">Siapa yang Wajib Ikut?</h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Metode MindTrade bersifat universal, namun dampaknya paling besar untuk 4 tipe trader ini.
              Apakah Anda salah satunya?
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
             {/* Persona 1 */}
             <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-trading-accent transition-all group hover:-translate-y-2 hover:shadow-xl flex flex-col h-full">
                <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-trading-accent group-hover:text-white transition-colors text-slate-400 border border-slate-700 group-hover:border-transparent">
                  <UserCheck className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">The 'Donatur'</h3>
                <p className="text-sm text-slate-400 mb-6 flex-grow leading-relaxed">Trader pemula yang merasa market selalu curang dan rutin menyumbang uang (Deposit) ke broker.</p>
                <div className="flex items-center gap-2 text-xs text-green-400 font-bold bg-green-900/20 py-2 px-3 rounded-lg w-fit mt-auto border border-green-900/30">
                  <CheckCircle className="w-3 h-3" /> Stop Loss
                </div>
             </div>

             {/* Persona 2 */}
             <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-trading-accent transition-all group hover:-translate-y-2 hover:shadow-xl flex flex-col h-full">
                <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-trading-accent group-hover:text-white transition-colors text-slate-400 border border-slate-700 group-hover:border-transparent">
                  <Search className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">The Analyst</h3>
                <p className="text-sm text-slate-400 mb-6 flex-grow leading-relaxed">Jago gambar chart, paham semua indikator, tapi mental 'kerupuk'. Gemetar saat entry, panik saat floating.</p>
                <div className="flex items-center gap-2 text-xs text-green-400 font-bold bg-green-900/20 py-2 px-3 rounded-lg w-fit mt-auto border border-green-900/30">
                  <CheckCircle className="w-3 h-3" /> Build Confidence
                </div>
             </div>

             {/* Persona 3 */}
             <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-trading-accent transition-all group hover:-translate-y-2 hover:shadow-xl flex flex-col h-full">
                <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-trading-accent group-hover:text-white transition-colors text-slate-400 border border-slate-700 group-hover:border-transparent">
                  <Clock className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">The Part-Timer</h3>
                <p className="text-sm text-slate-400 mb-6 flex-grow leading-relaxed">Karyawan yang trading curi-curi waktu. Stress ganda (kerjaan + market). Butuh sistem yang tenang.</p>
                <div className="flex items-center gap-2 text-xs text-green-400 font-bold bg-green-900/20 py-2 px-3 rounded-lg w-fit mt-auto border border-green-900/30">
                  <CheckCircle className="w-3 h-3" /> Manage Stress
                </div>
             </div>

             {/* Persona 4 */}
             <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-trading-accent transition-all group hover:-translate-y-2 hover:shadow-xl flex flex-col h-full">
                <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-trading-accent group-hover:text-white transition-colors text-slate-400 border border-slate-700 group-hover:border-transparent">
                  <Trophy className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">The Veteran</h3>
                <p className="text-sm text-slate-400 mb-6 flex-grow leading-relaxed">Sudah profit, tapi mengalami burnout/kebosanan. Butuh 'Gym Mental' untuk menjaga performa puncak.</p>
                <div className="flex items-center gap-2 text-xs text-green-400 font-bold bg-green-900/20 py-2 px-3 rounded-lg w-fit mt-auto border border-green-900/30">
                  <CheckCircle className="w-3 h-3" /> Peak Performance
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* --- THE BONUSES (VALUE STACK) --- */}
      <section className="py-24 bg-gradient-to-b from-indigo-950 to-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
           <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-serif">
                Tapi Tunggu...<br/>
                <span className="text-trading-gold">Ada Bonus Gila!</span>
              </h2>
              <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
                Jika Anda bergabung hari ini, kami tidak hanya memberikan materi bacaan.<br className="hidden md:block"/>
                Kami memberikan <strong>7 Fitur Premium Aplikasi</strong> senilai puluhan juta rupiah secara <span className="underline decoration-trading-gold decoration-4 underline-offset-4">GRATIS</span>.
              </p>
           </div>

           <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {bonusFeatures.map((bonus, idx) => {
                const Icon = bonus.icon;
                return (
                  <div key={idx} className={`bg-slate-900 p-6 rounded-3xl border ${bonus.border} relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 shadow-xl flex flex-col`}>
                    <div className="absolute top-0 right-0 bg-slate-800/80 backdrop-blur text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl z-10 border-b border-l border-slate-700">
                      BONUS #{idx + 1}
                    </div>
                    <div className={`w-14 h-14 ${bonus.bg} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                        <Icon className={`w-7 h-7 ${bonus.color}`} />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{bonus.title}</h3>
                    <p className="text-slate-400 text-sm mb-4 leading-relaxed flex-grow">
                      {bonus.desc}
                    </p>
                    <div className={`mt-auto border-t border-dashed border-slate-700 pt-3`}>
                        <p className={`${bonus.color} font-bold text-xs`}>Senilai: {bonus.val}</p>
                    </div>
                  </div>
                );
              })}
           </div>
        </div>
      </section>

      {/* --- THE OFFER (PRICING STACK) --- */}
      <section id="pricing" className="py-24 bg-slate-950">
        <div className="max-w-4xl mx-auto px-6">
           <div className="bg-slate-900 border-2 border-trading-gold rounded-[2rem] p-8 md:p-14 relative shadow-[0_0_80px_rgba(251,191,36,0.1)] overflow-hidden">
              
              {/* Ribbon Desktop Only - or hidden on very small screens */}
              <div className="hidden sm:block absolute top-8 -right-12 bg-trading-gold text-slate-900 font-bold py-1 px-14 rotate-45 shadow-lg z-10">
                BEST DEAL
              </div>

              <div className="text-center mb-10 border-b border-slate-800 pb-10">
                 <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 font-serif">Total Value yang Anda Dapat</h2>
                 
                 <div className="space-y-6 max-w-lg mx-auto text-left text-slate-300 mb-8">
                    {/* Item 1 */}
                    <div className="flex justify-between items-start border-b border-slate-800/50 pb-4">
                      <div className="flex gap-3">
                        <div className="mt-1"><CheckCircle className="w-5 h-5 text-trading-up"/></div>
                        <div>
                           <span className="font-bold text-white block text-lg">Course 30 Hari Mental Baja</span>
                           <span className="text-sm text-slate-500">Materi Harian, Kuis, & Sertifikat</span>
                        </div>
                      </div>
                      <span className="font-bold text-slate-400">Rp 999.000</span>
                    </div>

                    {/* Item 2 */}
                    <div className="flex justify-between items-start border-b border-slate-800/50 pb-4">
                      <div className="flex gap-3">
                        <div className="mt-1"><CheckCircle className="w-5 h-5 text-trading-up"/></div>
                        <div>
                           <span className="font-bold text-indigo-300 block text-lg">Bonus: Dr. Candle AI (Lifetime)</span>
                           <span className="text-sm text-indigo-500/70">Psikiater Trading Pribadi 24/7</span>
                        </div>
                      </div>
                      <span className="font-bold text-indigo-300">Rp 5.000.000</span>
                    </div>

                    {/* Item 3 - The Recap */}
                    <div className="flex justify-between items-start">
                      <div className="flex gap-3">
                        <div className="mt-1"><CheckCircle className="w-5 h-5 text-trading-up"/></div>
                        <div>
                           <span className="font-bold text-emerald-300 block text-lg">Bonus: 6 Premium Tools</span>
                           <div className="text-sm text-emerald-500/70 mt-1 grid grid-cols-1 gap-1">
                              <span className="flex items-center gap-1.5">• Smart Journal Analyzer</span>
                              <span className="flex items-center gap-1.5">• SOS Panic Button</span>
                              <span className="flex items-center gap-1.5">• Ritual Pre-Trade</span>
                              <span className="flex items-center gap-1.5">• Iron Rules Guardian</span>
                              <span className="flex items-center gap-1.5">• Simulator Koin</span>
                              <span className="flex items-center gap-1.5">• Kapsul Waktu</span>
                           </div>
                        </div>
                      </div>
                      <span className="font-bold text-emerald-300">Rp 3.100.000</span>
                    </div>
                 </div>

                 <div className="flex justify-between max-w-lg mx-auto border-t border-slate-700 pt-6">
                    <span className="font-bold text-white text-xl">TOTAL VALUE</span>
                    <span className="font-bold text-white text-xl line-through decoration-red-500 decoration-4">Rp 9.099.000</span>
                 </div>
              </div>

              <div className="text-center">
                 <p className="text-slate-400 mb-3 text-lg">Investasi Promo Hari Ini:</p>
                 <div className="flex items-baseline justify-center gap-1 mb-10">
                    <span className="text-slate-400 text-2xl">Rp</span>
                    <span className="text-7xl md:text-8xl font-bold text-white tracking-tighter">99</span>
                    <span className="text-2xl md:text-3xl text-slate-400 font-bold">.000</span>
                 </div>
                 
                 <button 
                   onClick={handleBuy}
                   className="w-full md:w-auto px-8 md:px-16 py-5 bg-trading-accent hover:bg-blue-600 text-white rounded-xl font-bold text-xl md:text-2xl shadow-xl shadow-blue-500/20 transition-all hover:scale-105 flex items-center justify-center gap-3 mx-auto animate-pulse"
                 >
                   <Gift className="w-7 h-7" /> AMBIL PROMO SEKARANG
                 </button>
                 <p className="text-xs text-slate-500 mt-6 leading-relaxed max-w-md mx-auto">
                   Akses Digital langsung dikirim ke email setelah pembayaran.
                 </p>
              </div>
           </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-24 bg-slate-900 border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif flex items-center justify-center gap-3">
              <CircleHelp className="w-8 h-8 text-trading-gold" /> Pertanyaan Sering Diajukan
            </h2>
            <p className="text-slate-400">Ragu? Temukan jawabannya di sini.</p>
          </div>
          
          <div className="space-y-4">
            {faqData.map((item, idx) => (
              <div key={idx} className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-950 transition-all hover:border-slate-700">
                 <button
                   onClick={() => toggleFaq(idx)}
                   className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-900/50 transition-colors focus:outline-none"
                 >
                   <span className="font-bold text-lg text-slate-200">{item.q}</span>
                   <div className={`p-2 rounded-full bg-slate-800 transition-transform duration-300 ${activeFaq === idx ? 'rotate-180 bg-trading-accent text-white' : 'text-slate-500'}`}>
                      <ChevronDown className="w-5 h-5" />
                   </div>
                 </button>
                 <div 
                   className={`overflow-hidden transition-all duration-300 ease-in-out ${activeFaq === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                 >
                   <div className="p-6 pt-0 border-t border-slate-800/50">
                     <p className="text-slate-400 leading-relaxed pt-4 text-[15px] md:text-base">
                       {item.a}
                     </p>
                   </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-950 text-center border-t border-slate-900 px-6">
        <div className="flex justify-center items-center gap-2 mb-4 opacity-50">
          <BrainCircuit className="w-6 h-6" />
          <span className="font-bold text-xl">MindTrade AI</span>
        </div>
        <p className="text-slate-600 text-sm leading-relaxed max-w-md mx-auto">
          &copy; {new Date().getFullYear()} MindTrade AI. Dibuat dengan ❤️ untuk Trader Indonesia.<br/>
          Trading berisiko tinggi. Platform ini adalah alat edukasi psikologi, bukan penasihat keuangan.
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;