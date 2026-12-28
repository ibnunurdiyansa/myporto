import type { StaticImageData } from "next/image";
import beenglishMobile from "@/public/images/beenglish-mobile.webp";
import beenglish from "@/public/images/beenglish.webp";
import systemaMobile from "@/public/images/systema-mobile.webp";
import systema from "@/public/images/systema.webp";
import toeflMobile from "@/public/images/toefl-mobile.webp";
import toeflQuiz from "@/public/images/toefl-quiz.webp";

export const profile = {
  name: "Ibnu Nurdiyansa",
  role: "Junior Web Developer",
  location: "Kabupaten Tangerang, Banten",
  email: "ibunu.nurdiyansa28@gmail.com",
  linkedin: "https://www.linkedin.com/in/ibnu-nurdiyansa-906455203/",
  whatsapp: "https://wa.me/62895331887310",
};

export type Project = {
  title: string;
  role: string;
  description: string;
  points: string[];
  tech: string[];
  theme: "toefl" | "beenglish" | "systema";
  desktop: { src: StaticImageData; alt: string };
  mobile: { src: StaticImageData; alt: string };
  note?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "Quiz Online TOEFL",
    role: "Full-stack Developer, dalam tim",
    description:
      "Aplikasi latihan TOEFL yang menilai jawaban secara otomatis dan memberi rekomendasi belajar.",
    points: [
      "Empat bagian soal dengan timer.",
      "Prediksi level kemampuan dengan metode Naïve Bayes.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    theme: "toefl",
    desktop: {
      src: toeflQuiz,
      alt: "Halaman soal bagian Structure dengan pilihan ganda dan timer",
    },
    mobile: { src: toeflMobile, alt: "Halaman hasil kuis di ponsel dengan prediksi level" },
    note: "Gambar memakai soal dan nilai contoh.",
  },
  {
    title: "Beenglish, Sistem Informasi Lembaga",
    role: "Dikerjakan sendiri",
    description:
      "Website lembaga kursus bahasa Inggris BEE (Bright Excellent English) yang memuat profil, program, dan biaya kursus.",
    points: [
      "Tersedia dalam bahasa Indonesia dan Inggris.",
      "Dilengkapi proyek panel admin terpisah.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "next-intl"],
    theme: "beenglish",
    desktop: { src: beenglish, alt: "Beranda website Beenglish dengan ajakan mendaftar kursus" },
    mobile: { src: beenglishMobile, alt: "Beranda Beenglish di ponsel" },
  },
  {
    title: "Desain Ulang Web Systema Precision",
    role: "Proyek pribadi",
    description: "Prototipe desain ulang profil perusahaan manufaktur yang responsif.",
    points: ["Halaman beranda, produk, tentang, dan kontak."],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    theme: "systema",
    desktop: { src: systema, alt: "Beranda prototipe web manufaktur dengan latar gelap" },
    mobile: { src: systemaMobile, alt: "Beranda prototipe web manufaktur di ponsel" },
    note: "Proyek belajar, bukan situs resmi perusahaan.",
    repo: "https://github.com/ibnunurdiyansa/systema-precision",
  },
];

export const schoolProject = {
  title: "Sistem Ticketing Online",
  role: "Proyek akhir SMK",
  description: "Sistem pemesanan tiket berbasis web, dari pengelolaan data sampai laporan transaksi.",
  result: "Diuji dan dinilai oleh guru SMK dan dosen perguruan tinggi.",
  tech: ["PHP Native", "MySQL"],
};

export const skills = [
  { level: "Mahir", items: ["PHP Native", "Laravel", "MySQL", "Desain database"] },
  { level: "Menengah", items: ["HTML", "CSS", "JavaScript", "React dan Next.js"] },
  { level: "Dasar", items: ["Python"] },
];

// start dan end memakai tahun desimal supaya bisa digambar di garis waktu (Apr 2026 = 2026.25).
export type Entry = {
  period: string;
  start: number;
  end: number;
  title: string;
  place: string;
  detail?: string;
};

export type EntryGroup = { title: string; tone: "work" | "activity" | "education"; entries: Entry[] };

export const timeline: EntryGroup[] = [
  {
    title: "Pekerjaan",
    tone: "work",
    entries: [
      {
        period: "Apr 2026 – sekarang",
        start: 2026.25,
        end: 2027,
        title: "Engineering Technician",
        place: "PT Summarecon Agung Tbk",
        detail: "Inspeksi rutin gedung, pemantauan kondisi aset, dan pengelolaan data preventive maintenance.",
      },
      {
        period: "Jan – Apr 2026",
        start: 2026,
        end: 2026.25,
        title: "Production Operations & Welding Inspection",
        place: "PT Systema Precision",
        detail: "Operasional produksi dan pemeriksaan hasil pengelasan sesuai standar kualitas.",
      },
      {
        period: "Jan – Feb 2025",
        start: 2025,
        end: 2025.17,
        title: "System & Data Management Support",
        place: "CV ACS Snack, Kota Tangerang",
        detail: "Menyusun database pelanggan dan penjualan untuk 300+ warung, serta laporan penjualan mingguan.",
      },
      {
        period: "Jun – Sep 2019",
        start: 2019.42,
        end: 2019.75,
        title: "IT Support & Administrasi",
        place: "BP3 Curug, Kabupaten Tangerang",
        detail: "Instalasi dan perbaikan software, pendataan aset IT, dan dukungan teknis harian.",
      },
    ],
  },
  {
    title: "Kegiatan",
    tone: "activity",
    entries: [
      {
        period: "2023",
        start: 2023,
        end: 2024,
        title: "Ketua & Pemateri Pengabdian Masyarakat",
        place: "SMK YAPISDA Cisoka",
        detail: "Mengajarkan HTML, CSS, dan konsep dasar website kepada siswa SMK.",
      },
      {
        period: "2020",
        start: 2020,
        end: 2021,
        title: "Panitia PPDB, input data",
        place: "SMKN 12 Kabupaten Tangerang",
        detail: "Mendampingi pendaftaran online dan memeriksa kelengkapan data calon siswa.",
      },
    ],
  },
  {
    title: "Pendidikan",
    tone: "education",
    entries: [
      {
        period: "2021 – 2026",
        start: 2021.67,
        end: 2026.33,
        title: "S.Kom, Teknik Informatika",
        place: "Universitas Pamulang",
        detail: "IPK 3,27",
      },
      {
        period: "2018 – 2021",
        start: 2018.5,
        end: 2021.58,
        title: "Rekayasa Perangkat Lunak",
        place: "SMKN 12 Kabupaten Tangerang",
      },
    ],
  },
];

export const certificates: { year: string; title: string; issuer: string; url?: string }[] = [
  { year: "2025", title: "Junior Web Developer", issuer: "BNSP" },
  { year: "2025", title: "Sertifikasi Bidang Pemrograman", issuer: "LSP Universitas Pamulang" },
  {
    year: "2024",
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding Indonesia",
    url: "https://www.dicoding.com/certificates/JLX14N0KJX72",
  },
  {
    year: "2024",
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia",
    url: "https://www.dicoding.com/certificates/L4PQ53N64ZO1",
  },
  { year: "2024", title: "Laravel Bootcamp", issuer: "HIMTIF Universitas Pamulang" },
  { year: "2024", title: "Webinar UI/UX Design", issuer: "Digicode by TDI" },
  { year: "2022", title: "Jarviscamp Web Development", issuer: "PT Jarvis Integrasi Solusi" },
  { year: "2022", title: "Data Management Staff", issuer: "BNSP" },
];
