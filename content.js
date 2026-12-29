/**
 * ============================================================
 *  DAPUR SEPEKAN — PUSAT KONTEN
 *  Semua teks, data paket, USP, langkah cara kerja, FAQ, dan
 *  path gambar dikelola secara terpusat di file ini.
 * ============================================================
 */

const CONTENT = {

  // ============================================================
  //  INFORMASI BRAND
  // ============================================================
  brand: {
    name: "Dapur Sepekan",
    tagline: "Your Family Weekly Home-Cooked Meal Solution.",
    description:
      "Solusi makanan rumahan mingguan untuk keluarga urban yang sibuk. Praktis, higienis, dan bergizi.",
    instagram: "@dapursepekan",
    instagramUrl: "https://instagram.com/dapursepekan",
    facebook: "@dapursepekan",
    facebookUrl: "https://www.facebook.com/profile.php?id=61597854338479",
    email: "dsepekan@gmail.com",
  },

  // ============================================================
  //  NAVBAR (Centered Links)
  // ============================================================
  navbar: {
    menuItems: [
      { label: "Beranda",    href: "#beranda" },
      { label: "Cara Kerja", href: "#cara-kerja" },
      { label: "Paket",      href: "#paket" },
      { label: "FAQ",        href: "#faq" },
    ],
    ctaButton: "Daftar Sekarang",
    ctaHref: "#area-layanan",
  },

  // ============================================================
  //  HERO SECTION — Teks HTML/CSS Tajam di atas Foto Bersih
  // ============================================================
  hero: {
    image: "assets/hero-dapur-sepekan.jpg",
    imageAlt:
      "Dapur Sepekan — Paket langganan lauk rumahan siap saji dalam kemasan vakum dan cooler box di meja dapur.",
    badge: "COMING SOON",
    eyebrow: "YOUR FAMILY HOME-COOKED MEAL SOLUTION",
    headlineLine1: "A NEW WAY TO",
    headlineLine2: "ENJOY",
    headlineLine3: "FAMILY MEALS!",
    subhead: "Stress Setiap Hari Mikirin Menu? Saatnya Punya Solusi!",
    intro: "Kenalan yuk dengan Dapur Sepekan!",
    description:
      "Solusi family meal prep mingguan dengan pilihan porsi yang beragam dan fleksibel, mudah disimpan dan disajikan kapan saja. Serasa punya home chef sendiri!",
    ctaLabel: "Daftar menjadi yang pertama!",
    ctaLink: "#area-layanan",
  },

  // ============================================================
  //  UNIQUE SELLING POINT (USP) — 3 Kiri + Produk Tengah + 3 Kanan
  // ============================================================
  usp: {
    headlineLine1: "Mengatur Menu Keluarga Setiap Hari",
    headlineLine2: "Memang Nggak Selalu Mudah!",
    productImage: "assets/usp-product.png",
    productImageAlt: "Paket Solo Dapur Sepekan — Garlic Asian Beef dengan sajian nasi hangat",

    leftItems: [
      {
        iconId: "usp-work-meal",
        animClass: "usp-icon--float",
        title: "SIBUK BEKERJA, BINGUNG MENYIAPKAN MENU SEHAT?",
        description:
          "Hadir dengan pilihan menu rumahan bergizi untuk membantu keluarga sibuk tetap makan sehat setiap hari kerja.",
      },
      {
        iconId: "usp-catering-check",
        animClass: "usp-icon--tilt",
        title: "KATERING HARIAN BELUM TENTU SESUAI KEBUTUHAN?",
        description:
          "Tersedia Paket Solo (1 Pax) hingga Paket Family (4 Pax) dengan durasi fleksibel 1 minggu, 1 bulan, atau 3 bulan.",
      },
      {
        iconId: "usp-menu-board",
        animClass: "usp-icon--wiggle",
        title: "INGIN LEBIH BEBAS MEMILIH MENU?",
        description:
          "Nikmati kebebasan menentukan variasi lauk rumahan untuk 5 hari seminggu agar makan bersama keluarga tidak bosan.",
      },
    ],

    rightItems: [
      {
        iconId: "usp-vacuum-lock",
        animClass: "usp-icon--float-lock",
        title: "KEMASAN VAKUM HIGIENIS",
        description:
          "Dikemas kedap udara dalam format Chilled atau Frozen agar kualitas, rasa, dan kesegaran makanan tetap terjaga.",
      },
      {
        iconId: "usp-warm-pot",
        animClass: "usp-icon--steam",
        title: "PRAKTIS TINGGAL HANGATKAN",
        description:
          "Lauk siap saji yang mudah disimpan dan dihangatkan kapan saja dalam hitungan menit, serasa punya home chef sendiri.",
      },
      {
        iconId: "usp-wallet-save",
        animClass: "usp-icon--pulse",
        title: "HEMAT WAKTU & BIAYA",
        description:
          "Bebas repot belanja harian dan memotong bahan, lebih efisien untuk rutinitas dibanding jajan atau makan di luar.",
      },
    ],
  },

  // ============================================================
  //  PILIHAN PAKET — 6 Kartu Sticky Horizontal Scroll (01–06)
  // ============================================================
  packages: {
    eyebrow: "Pilihan Paket",
    title: "Pilih Paket yang Tepat untuk Keluarga Kamu",
    subtitle: "5 variasi menu per minggu · Format Chilled & Frozen · Dikirim langsung ke rumah",
    referencePrice: "Rp37.500",
    ctaLabel: "Pilih Paket Ini",
    ctaLink: "#area-layanan",

    items: [
      {
        number: "01",
        id: "solo-1w",
        category: "Paket Solo",
        paxBadge: "1 Pax · per hari",
        title: "Paket Solo – 1 Minggu",
        duration: "1 Minggu",
        priceStrike: null,
        pricePerPax: "Rp37.500",
        priceTotal: "Rp187.500",
        isPopular: false,
        image: "assets/paket-solo-1m.jpg",
        imageAlt: "Paket Solo 1 Minggu (1 Pax) Dapur Sepekan",
        description:
          "Cocok untuk kamu yang ingin mencoba Dapur Sepekan selama satu minggu penuh tanpa komitmen jangka panjang.",
        benefits: [
          "1 porsi per hari · 5 variasi menu per minggu",
          "Tanpa komitmen jangka panjang",
          "Variasi menu harian rumahan",
        ],
      },
      {
        number: "02",
        id: "solo-1m",
        category: "Paket Solo",
        paxBadge: "1 Pax · per hari",
        title: "Paket Solo – 1 Bulan",
        duration: "1 Bulan",
        priceStrike: "Rp37.500",
        pricePerPax: "Rp35.000",
        priceTotal: "Rp700.000",
        isPopular: false,
        image: "assets/paket-solo-1b.jpg",
        imageAlt: "Paket Solo 1 Bulan (1 Pax) Dapur Sepekan",
        description:
          "Hemat lebih banyak dengan berlangganan sebulan penuh. Praktis untuk rutinitas kerja harian kamu.",
        benefits: [
          "1 porsi per hari · 5 variasi menu per minggu",
          "Lebih hemat dari paket mingguan",
          "Variasi menu mingguan berganti",
        ],
      },
      {
        number: "03",
        id: "solo-3m",
        category: "Paket Solo",
        paxBadge: "1 Pax · per hari",
        title: "Paket Solo – 3 Bulan",
        duration: "3 Bulan",
        priceStrike: "Rp37.500",
        pricePerPax: "Rp32.500",
        priceTotal: "Rp1.950.000",
        isPopular: true,
        image: "assets/paket-solo-3b.jpg",
        imageAlt: "Paket Solo 3 Bulan (1 Pax) Dapur Sepekan — Terpopuler",
        description:
          "Harga terbaik untuk kamu yang sudah yakin dengan gaya hidup meal prep mingguan yang praktis dan sehat.",
        benefits: [
          "1 porsi per hari · 5 variasi menu per minggu",
          "Harga per porsi paling hemat untuk Solo",
          "Komitmen terbaik untuk kebiasaan makan sehat",
        ],
      },
      {
        number: "04",
        id: "family-1w",
        category: "Paket Family",
        paxBadge: "4 Pax · per hari",
        title: "Paket Family – 1 Minggu",
        duration: "1 Minggu",
        priceStrike: "Rp37.500",
        pricePerPax: "Rp35.000",
        priceTotal: "Rp700.000",
        isPopular: false,
        image: "assets/paket-family-1m.jpg",
        imageAlt: "Paket Family 1 Minggu (4 Pax) Dapur Sepekan",
        description:
          "Paket keluarga mingguan untuk kamu yang baru ingin mencoba layanan Dapur Sepekan bersama seluruh keluarga.",
        benefits: [
          "4 porsi per hari · 5 variasi menu per minggu",
          "Cocok untuk keluarga kecil & urban",
          "Variasi menu harian disukai semua anggota keluarga",
        ],
      },
      {
        number: "05",
        id: "family-1m",
        category: "Paket Family",
        paxBadge: "4 Pax · per hari",
        title: "Paket Family – 1 Bulan",
        duration: "1 Bulan",
        priceStrike: "Rp37.500",
        pricePerPax: "Rp32.500",
        priceTotal: "Rp2.600.000",
        isPopular: true,
        image: "assets/paket-family-1b.jpg",
        imageAlt: "Paket Family 1 Bulan (4 Pax) Dapur Sepekan — Terpopuler",
        description:
          "Pilihan terpopuler untuk keluarga yang menginginkan konsistensi makanan rumahan bergizi setiap pekan.",
        benefits: [
          "4 porsi per hari · 5 variasi menu per minggu",
          "Lebih hemat dari paket mingguan",
          "Paling banyak dipilih keluarga",
        ],
      },
      {
        number: "06",
        id: "family-3m",
        category: "Paket Family",
        paxBadge: "4 Pax · per hari",
        title: "Paket Family – 3 Bulan",
        duration: "3 Bulan",
        priceStrike: "Rp37.500",
        pricePerPax: "Rp30.000",
        priceTotal: "Rp7.200.000",
        isPopular: false,
        image: "assets/paket-family-3b.jpg",
        imageAlt: "Paket Family 3 Bulan (4 Pax) Dapur Sepekan",
        description:
          "Nilai terbaik untuk keluarga yang siap beralih ke solusi makanan rumahan mingguan jangka panjang.",
        benefits: [
          "4 porsi per hari · 5 variasi menu per minggu",
          "Harga per porsi paling hemat (Rp30.000/pax)",
          "Nilai terbaik untuk kebutuhan makan keluarga",
        ],
      },
    ],
  },

  // ============================================================
  //  PEMBATAS (Transisi Pilihan Paket -> Cara Kerja)
  // ============================================================
  divider: {
    eyebrow: "LANGKAH BERIKUTNYA",
    headline: "Sudah Tahu Paket yang Pas?",
    subtext: "Scroll ke bawah untuk melihat alur pengiriman Dapur Sepekan.",
  },

  // ============================================================
  //  CARA KERJA — Sticky Scrollytelling 4 Langkah
  // ============================================================
  howItWorks: {
    eyebrow: "Cara Kerja",
    title: "Semudah Ini Menikmati Makanan Rumahan",
    steps: [
      {
        number: "01",
        iconId: "step-paket",
        animClass: "step-icon--float",
        title: "Pilih Paket",
        description:
          "Pilih paket yang sesuai dengan kebutuhan keluarga kamu — Paket Solo atau Paket Family, dengan pilihan langganan 1 minggu, 1 bulan, atau 3 bulan.",
        image: "assets/cara-kerja-1.jpg",
        imageAlt: "Langkah 1 — Memilih paket langganan Dapur Sepekan melalui ponsel",
        objectPosition: "50% 68%",
      },
      {
        number: "02",
        iconId: "step-menu",
        animClass: "step-icon--flame",
        title: "Menu Disiapkan",
        description:
          "Tim Dapur Sepekan menyiapkan variasi menu rumahan untuk 5 hari dalam seminggu, dirancang untuk memastikan kamu dan keluarga tidak bosan.",
        image: "assets/cara-kerja-2.jpg",
        imageAlt: "Langkah 2 — Chef Dapur Sepekan memasak menu rumahan segar",
        objectPosition: "50% 55%",
      },
      {
        number: "03",
        iconId: "step-kirim",
        animClass: "step-icon--drive",
        title: "Dikirim ke Rumah",
        description:
          "Makanan disiapkan dengan format Frozen dan dikirimkan langsung ke rumah kamu dalam kemasan vakum yang terjaga kualitasnya.",
        image: "assets/cara-kerja-3.jpg",
        imageAlt: "Langkah 3 — Kurir mengantarkan paket makanan Dapur Sepekan ke rumah",
        objectPosition: "50% 45%",
      },
      {
        number: "04",
        iconId: "step-sajian",
        animClass: "step-icon--steam",
        title: "Nikmati Bersama Keluarga",
        description:
          "Sajikan makanan rumahan lezat untuk keluarga kamu setiap hari, tanpa harus repot berbelanja atau memasak dari nol.",
        image: "assets/cara-kerja-4.jpg",
        imageAlt: "Langkah 4 — Keluarga menikmati sajian rumahan hangat bersama di meja makan",
        objectPosition: "50% 42%",
      },
    ],
  },

  // ============================================================
  //  FAQ — Pertanyaan & Jawaban Asli Dapur Sepekan
  // ============================================================
  faq: {
    eyebrow: "FAQ",
    title: "Pertanyaan yang Sering Ditanyakan",
    subtitle: "Punya pertanyaan lain? Hubungi kami melalui Instagram @dapursepekan.",
    image: "assets/faq-hidangan.jpg",
    imageAlt: "Aneka hidangan rumahan Dapur Sepekan tersaji hangat di meja makan keluarga",

    questions: [
      {
        question: "Apa itu Dapur Sepekan?",
        answer:
          "Dapur Sepekan adalah layanan solusi makanan rumahan mingguan untuk keluarga. Kami menyiapkan menu makanan rumahan yang praktis, bervariasi, dan berkualitas — sehingga kamu tidak perlu lagi repot berbelanja bahan makanan dan memasak setiap hari.",
      },
      {
        question: "Kapan Dapur Sepekan akan launching?",
        answer:
          "Dapur Sepekan saat ini sedang dalam tahap persiapan. Kami akan mengumumkan tanggal launching melalui Instagram kami. Daftar Early Access sekarang agar kamu menjadi yang pertama mendapatkan informasi resmi.",
      },
      {
        question: "Apa pilihan durasi langganan yang tersedia?",
        answer:
          "Dapur Sepekan menyediakan tiga pilihan durasi langganan: 1 minggu, 1 bulan, dan 3 bulan — tersedia untuk Paket Solo (1 Pax) maupun Paket Family (4 Pax).",
      },
      {
        question: "Berapa menu yang disiapkan per minggu?",
        answer:
          "Setiap paket mencakup 5 hari menu per minggu (hari kerja Senin–Jumat). Variasi menu dirancang agar kamu dan keluarga tidak bosan.",
      },
      {
        question: "Di area mana saja Dapur Sepekan melayani pelanggan?",
        answer:
          "Saat ini Dapur Sepekan berencana melayani pemesanan di wilayah Tangerang Selatan (Tangsel) dan Gading Serpong. Untuk sementara, layanan kami belum tersedia di luar area tersebut. Kami akan menginformasikan apabila cakupan layanan bertambah.",
      },
      {
        question: "Bagaimana cara mendapatkan informasi saat Dapur Sepekan launching?",
        answer:
          "Daftarkan nama dan username Instagram kamu melalui formulir Early Access di halaman ini. Kami akan menghubungi kamu melalui Instagram saat Dapur Sepekan siap launching, termasuk penawaran eksklusif bagi pendaftar awal.",
      },
    ],
  },

  // ============================================================
  //  THANK YOU POPUP
  // ============================================================
  thankYou: {
    title: "Terima Kasih!",
    message:
      "Kamu sudah terdaftar sebagai Early Access. Kami akan menghubungi kamu melalui Instagram saat Dapur Sepekan siap launching.",
    subMessage: "Pantau terus Instagram @dapursepekan untuk update terbaru.",
    closeButton: "Tutup",
  },

  // ============================================================
  //  PRIVACY POLICY — Isi popup kebijakan privasi
  // ============================================================
  privacyPolicy: {
    title: "Kebijakan Privasi",
    lastUpdated: "Desember 2026",
    content: [
      {
        heading: "Data yang Kami Kumpulkan",
        text: "Melalui formulir Early Access, Dapur Sepekan hanya mengumpulkan dua informasi: (1) Nama kamu, dan (2) Username Instagram kamu. Kami tidak mengumpulkan data lain melalui formulir ini.",
      },
      {
        heading: "Penggunaan Data",
        text: "Data yang kamu berikan hanya digunakan untuk keperluan informasi Early Access dan update seputar launching Dapur Sepekan. Kami akan menghubungi kamu melalui Instagram untuk menyampaikan informasi terkait peluncuran layanan.",
      },
      {
        heading: "Keamanan Data",
        text: "Kami berkomitmen untuk menjaga keamanan data kamu. Data yang dikumpulkan disimpan secara terbatas dan hanya digunakan untuk tujuan yang disebutkan di atas.",
      },
      {
        heading: "Pertanyaan",
        text: "Jika kamu memiliki pertanyaan terkait kebijakan privasi ini, silakan hubungi kami melalui Instagram @dapursepekan atau email dsepekan@gmail.com.",
      },
    ],
    closeButton: "Tutup",
  },

  // ============================================================
  //  FOOTER BARU
  // ============================================================
  footer: {
    logo: "assets/footer-logo.png",
    logoAlt: "Dapur Sepekan",
    description:
      "Solusi makanan rumahan mingguan untuk keluarga urban yang sibuk. Praktis, higienis, dan bergizi.",
    socialTitle: "SOCIAL",
    socials: [
      { platform: "instagram", label: "@dapursepekan", href: "https://instagram.com/dapursepekan" },
      { platform: "facebook",  label: "@dapursepekan", href: "https://www.facebook.com/profile.php?id=61597854338479" },
    ],
    contactTitle: "KONTAK",
    email: "dsepekan@gmail.com",
    copyright: "© 2026 Dapur Sepekan. Semua hak cipta dilindungi.",
  },

  // ============================================================
  //  GAMBAR & FAVICON
  // ============================================================
  images: {
    logoLight: "assets/logo-dapur-sepekan-white.png",
    logoDark:  "assets/logo-dapur-sepekan.png",
    logoAlt:   "Logo Dapur Sepekan",
    favicon:   "assets/favicon.png",
  },

};
