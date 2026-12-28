import type { StaticImageData } from "next/image";
import beenglishMobile from "@/public/images/beenglish-mobile.webp";
import beenglish from "@/public/images/beenglish.webp";
import beenglishFullMobile from "@/public/images/beenglish-full-mobile.webp";
import beenglishFull from "@/public/images/beenglish-full.webp";
import systemaFullMobile from "@/public/images/systema-full-mobile.webp";
import systemaFull from "@/public/images/systema-full.webp";
import systemaMobile from "@/public/images/systema-mobile.webp";
import systema from "@/public/images/systema.webp";
import toeflFull from "@/public/images/toefl-full.webp";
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

// src: tampilan awal; full: halaman penuh untuk animasi bergulir.
type Screen = { src: StaticImageData; full: StaticImageData; alt: string };

export type Project = {
  title: string;
  role: string;
  description: string;
  points: string[];
  tech: string[];
  tone: "mint" | "peach" | "coal";
  desktop: Screen;
  mobile: Screen;
  note?: string;
  repo?: string;
};

export const projects: Project[] = [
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
    tone: "mint",
    desktop: { src: beenglish, full: beenglishFull, alt: "Beranda website Beenglish dengan ajakan mendaftar kursus" },
    mobile: { src: beenglishMobile, full: beenglishFullMobile, alt: "Beranda Beenglish di ponsel" },
  },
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
    tone: "peach",
    desktop: {
      src: toeflQuiz,
      full: toeflFull,
      alt: "Halaman soal bagian Structure dengan pilihan ganda dan timer",
    },
    mobile: { src: toeflMobile, full: toeflMobile, alt: "Halaman hasil kuis di ponsel dengan prediksi level" },
    note: "Gambar memakai soal dan nilai contoh.",
  },
  {
    title: "Desain Ulang Web Systema Precision",
    role: "Proyek pribadi",
    description: "Prototipe desain ulang profil perusahaan manufaktur yang responsif.",
    points: ["Halaman beranda, produk, tentang, dan kontak."],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    tone: "coal",
    desktop: { src: systema, full: systemaFull, alt: "Beranda prototipe web manufaktur dengan latar gelap" },
    mobile: { src: systemaMobile, full: systemaFullMobile, alt: "Beranda prototipe web manufaktur di ponsel" },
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

export type Entry = {
  period: string;
  title: string;
  place: string;
  detail?: string;
};

export const experience: Entry[] = [
  {
    period: "Apr 2026 – sekarang",
    title: "Engineering Technician",
    place: "PT Summarecon Agung Tbk",
    detail: "Inspeksi rutin gedung, pemantauan kondisi aset, dan pengelolaan data preventive maintenance.",
  },
  {
    period: "Jan – Apr 2026",
    title: "Production Operations & Welding Inspection",
    place: "PT Systema Precision",
    detail: "Operasional produksi dan pemeriksaan hasil pengelasan sesuai standar kualitas.",
  },
  {
    period: "Jan – Feb 2025",
    title: "System & Data Management Support",
    place: "CV ACS Snack, Kota Tangerang",
    detail: "Menyusun database pelanggan dan penjualan untuk 300+ warung, serta laporan penjualan mingguan.",
  },
  {
    period: "Jun – Sep 2019",
    title: "IT Support & Administrasi",
    place: "BP3 Curug, Kabupaten Tangerang",
    detail: "Instalasi dan perbaikan software, pendataan aset IT, dan dukungan teknis harian.",
  },
];

export const education: Entry[] = [
  {
    period: "2021 – 2026",
    title: "S.Kom, Teknik Informatika",
    place: "Universitas Pamulang",
    detail: "IPK 3,27",
  },
  {
    period: "2018 – 2021",
    title: "Rekayasa Perangkat Lunak",
    place: "SMKN 12 Kabupaten Tangerang",
  },
];

export const activities: Entry[] = [
  {
    period: "2023",
    title: "Ketua & Pemateri Pengabdian Masyarakat",
    place: "SMK YAPISDA Cisoka",
    detail: "Mengajarkan HTML, CSS, dan konsep dasar website kepada siswa SMK.",
  },
  {
    period: "2020",
    title: "Panitia PPDB, input data",
    place: "SMKN 12 Kabupaten Tangerang",
    detail: "Mendampingi pendaftaran online dan memeriksa kelengkapan data calon siswa.",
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
