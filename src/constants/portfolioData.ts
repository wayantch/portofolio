import type { NavLink, StatItem, MetricCard, TechSkill, ProjectItem, ExperienceItem } from '../types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Tentang', href: '#about' },
  { label: 'Karya', href: '#work' },
  { label: 'Layanan', href: '#skills' },
  { label: 'Kontak', href: '#contact' },
];

export const STATS: StatItem[] = [
  { value: '3+', label: 'Thn Pengalaman' },
  { value: '5+', label: 'Proyek Selesai' },
];

export const METRIC_CARDS: MetricCard[] = [
  { value: '99%', label: 'Kepuasan Klien' },
  { value: '24/7', label: 'Dukungan Developer' },
];

export const TECH_STACK: TechSkill[] = [
  { name: 'HTML/CSS' },
  { name: 'JavaScript' },
  { name: 'React.js' },
  { name: 'Tailwind' },
  { name: 'MySQL' },
  { name: 'PHP/Laravel' },
  { name: 'TypeScript' },
  { name: 'Git' },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Sistem Penggajian Ayumi',
    category: 'Sistem Informasi & Payroll',
    image: '/ayumi.png',
    alt: 'Sistem Penggajian Ayumi',
    dataAlt: 'A web project dashboard mockup featuring a customized payroll interface with soft matcha green accents. The dashboard manages freelancer payrolls and daily activity logs of staff in a highly structured, modern admin panel.',
    isLarge: true,
    actionText: 'Lihat Studi Kasus',
    description: 'Sistem pengelolaan penggajian freelancer serta pelaporan rekam kegiatan harian staff secara terpusat di Ayumi.',
  },
  {
    title: 'Ringgit Catering',
    category: 'Catering & E-Commerce',
    image: '/ringgit.png',
    alt: 'Ringgit Catering Website',
    dataAlt: 'A web platform for Ringgit Catering, featuring clean layouts of premium pork culinary options. The interface allows direct interactions, checkout, and negotiation flows between administrators and clients.',
    isLarge: false,
    description: 'Website catering penjualan babi dengan konsep pembelian 2 arah langsung dari admin dan pembeli.',
    actionText: 'Kunjungi Website',
  },
  {
    title: 'Echo Green Solutions',
    category: 'Desain Website Korporat',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC7O29K1DfkjRJlBKSQtZhPjxxel_n82bnnyJkKZhznFjY9XbI7deai5qErIL3shRi6OyG19j5P3t8z8eWpJ0A0tYVF1I3G1UPCXauEq12-ukvakAuT4NiLcOs0Dx89HGoAereeAtqzKxsOC9ic59g1bRms5buyG7hl3Ay7Pkjf1ebFInXcBp-iKtnUwq3LHiyLJKJYP9VpUIFz_3rGCsw51FFOILkHdJFt_eN8duX8XpD3Qa-fSJ0W5xxZWpBrxWOieIPcywcmVq4r',
    alt: 'Web Korporasi',
    dataAlt: 'A clean, responsive corporate website mockup on a tablet screen, sitting on a light wooden desk next to a small matcha bowl. The screen displays a landing page for a sustainable tech company with large, elegant typography and minimalist imagery. The atmosphere is calm, organic, and professional, highlighted by soft morning sunlight.',
    isLarge: false,
    description: 'Situs web berkesinambungan bertema ekologis dan ramah lingkungan.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    yearRange: "2023 - 2024",
    tagClass: "text-primary bg-primary-fixed",
    title: "Programming Fundamentals",
    company: "IT Student",
    description:
      "Mempelajari dasar-dasar pemrograman, struktur data, dan logika algoritma sebagai fondasi dalam pengembangan aplikasi web.",
    alignLeft: true,
  },
  {
    yearRange: "2024 - 2025",
    tagClass: "text-secondary bg-secondary-container",
    title: "Web Development Projects",
    company: "Academic & Personal Projects",
    description:
      "Mulai mengembangkan berbagai aplikasi berbasis web menggunakan Laravel dan React, dengan fokus pada struktur aplikasi, integrasi backend, dan implementasi UI.",
    alignLeft: false,
  },
  {
    yearRange: "2025 - Sekarang",
    tagClass: "text-primary bg-primary-fixed",
    title: "Web Development & Internship",
    company: "Data Center • Internship",
    description:
      "Mengembangkan kemampuan dalam membangun aplikasi web yang lebih kompleks serta mendapatkan pengalaman langsung melalui program magang di lingkungan data center.",
    alignLeft: true,
  },
];
