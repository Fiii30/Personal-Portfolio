const experiences = [
  {
    period: "SAAT INI",
    role: "IT INTERN",
    company: "PT Dumbways Indonesia",
    description:
      "Mengembangkan kemampuan dalam membangun aplikasi web, mulai dari sisi frontend hingga backend.",
    details: [
      "Membangun antarmuka aplikasi menggunakan React dan JavaScript.",
      "Mengembangkan API dan fitur backend.",
      "Mempelajari autentikasi, integrasi layanan, dan alur pengembangan aplikasi.",
    ],
    technologies: ["React", "JavaScript", "Node.js", "Express"],
  },
  {
    period: "Feb 2023 — Apr 2023",
    role: "IT INTERN",
    company: "PLN E",
    description:
      "Mendukung aktivitas operasional dan pemeliharaan perangkat teknologi informasi.",
    details: [
      "Melakukan instalasi dan konfigurasi aplikasi serta sistem operasi.",
      "Membantu pemeliharaan hardware dan software.",
      "Melakukan pembaruan keamanan dan pengelolaan antivirus.",
      "Membantu monitoring jaringan dan pencatatan aktivitas menggunakan Excel.",
    ],
    technologies: ["Windows", "Networking", "Microsoft Excel"],
  },
  {
    period: "Aug 2025 — Aug 2026",
    role: "ADMIN GUDANG",
    company: "AHAS",
    description:
      "Mendukung pengelolaan stok dan aktivitas administrasi gudang suku cadang.",
    details: [
      "Memeriksa barang masuk dan keluar setiap hari.",
      "Melakukan pemeriksaan fisik dan audit persediaan.",
      "Membantu pelayanan pelanggan terkait kebutuhan suku cadang.",
    ],
    technologies: ["Inventory", "Microsoft Excel", "Administration"],
  },
];

const skillGroups = {
  LANGUAGE: [
    { name: "JavaScript", level: 4, label: "Project experience" },
    { name: "TypeScript", level: 3, label: "Project experience" },
    { name: "PHP", level: 4, label: "Developing" },
    { name: "Python", level: 2, label: "Learning" },
  ],
  FRONTEND: [
    { name: "React", level: 4, label: "Project experience" },
    { name: "Tailwind CSS", level: 3, label: "Project experience" },
    { name: "HTML & CSS", level: 4, label: "Project experience" },
  ],
  BACKEND: [
    { name: "Express.js", level: 4, label: "Project experience" },
    { name: "Next.js", level: 2, label: "Project experience" },
    { name: "Laravel", level: 3, label: "Learning" },
  ],
  DATABASE: [
    { name: "PostgreSQL", level: 4, label: "Project experience" },
    { name: "MySQL", level: 4, label: "Developing" },
    { name: "Prisma ORM", level: 3, label: "Project experience" },
    { name: "Supabase", level: 3, label: "Developing" },
  ],
};

const randomFacts = [
  "Saya tertarik membangun produk digital yang menyelesaikan masalah nyata.",
  "Saya senang mengeksplorasi teknologi baru melalui proyek mandiri.",
  "Saya tertarik pada pengembangan aplikasi dari frontend hingga backend.",
  "Saya percaya proyek nyata adalah salah satu cara terbaik untuk belajar.",
];

const principles = [
  {
    number: "01",
    title: "BUILD WITH PURPOSE",
    description:
      "Teknologi harus memiliki tujuan dan memberikan manfaat nyata bagi penggunanya.",
  },
  {
    number: "02",
    title: "KEEP LEARNING",
    description:
      "Terus belajar, bereksperimen, dan memperbaiki kemampuan melalui proses.",
  },
  {
    number: "03",
    title: "THINK IN SYSTEMS",
    description:
      "Melihat aplikasi sebagai satu kesatuan, bukan sekadar kumpulan halaman.",
  },
];

const education = [
  {
    id: "01",
    period: "2024 — PRESENT",
    institution: "UNIVERSITAS PAMULANG",
    degree: "S1 Sistem Informasi",
  },
  {
    id: "02",
    period: "2026",
    institution: "DUMBWAYS",
    degree: "Full Stack Web Developer Course",
  },
  {
    id: "03",
    period: "2021 — 2024",
    institution: "SMK MEDIA INFORMATIKA",
    degree: "Rekayasa Perangkat Lunak",
  },
];

const projects = [
  {
    id: "01",
    name: "OMNIPOS",
    year: "2026",
    category: "STORE MANAGEMENT",
    type: "FULL STACK DEVELOPMENT",
    description:
      "Aplikasi Point of Sale dan manajemen toko untuk membantu proses penjualan, pengelolaan produk, serta pemantauan persediaan barang.",
    contribution:
      "Mengembangkan alur kasir, manajemen produk dan inventori, autentikasi, serta proses restock dan penyesuaian stok.",
    features: [
      "Alur transaksi kasir",
      "Manajemen produk dan gambar",
      "Restock dan stock adjustment",
      "Riwayat transaksi",
      "Hak akses Admin dan Cashier",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "JWT",
      "Zod",
      "Tailwind CSS",
    ],
    coverTheme: "inverse",
    coverLabel: "RETAIL / POS",
    github: "",
    demo: "",
  },
  {
    id: "02",
    name: "DECKSNAP",
    year: "2026",
    category: "PHOTO CARD CREATOR",
    type: "FULL STACK DEVELOPMENT",
    description:
      "Aplikasi web mobile-first untuk mengubah foto menjadi koleksi kartu digital yang dapat diedit, disimpan, dan diekspor.",
    contribution:
      "Mengembangkan autentikasi, penyimpanan draft, struktur database, integrasi pembayaran, serta fitur generasi deskripsi kartu menggunakan AI.",
    features: [
      "Google OAuth authentication",
      "Editor kartu dan penyimpanan draft",
      "Ekspor PDF dan ZIP",
      "Integrasi Midtrans Snap",
      "Generasi konten kartu menggunakan Gemini API",
    ],
    technologies: [
      "Next.js",
      "TypeScript", 
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Midtrans",
      "Gemini API",
    ],
    coverTheme: "accent",
    coverLabel: "PHOTO / CARDS",
    github: "",
    demo: "",
  },
  {
    id: "03",
    name: "MYWATCHLIST",
    year: "2025",
    category: "WATCHLIST APPLICATION",
    type: "FRONTEND DEVELOPMENT",
    description:
      "Aplikasi watchlist sederhana untuk mencatat dan mengelola daftar film atau series yang ingin ditonton.",
    contribution:
      "Membangun antarmuka React, membuat komponen daftar dan kartu, mengelola data menggunakan state, serta menyimpan data dengan LocalStorage.",
    features: [
      "Daftar film dan series",
      "Komponen SeriesList dan SeriesCard",
      "Modal untuk interaksi pengguna",
      "Penyimpanan data menggunakan LocalStorage",
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "LocalStorage"],
    coverTheme: "inverse",
    coverLabel: "WATCH / LIST",
    github: "",
    demo: "",
  },
];

export { experiences, skillGroups, principles, randomFacts, projects, education };
