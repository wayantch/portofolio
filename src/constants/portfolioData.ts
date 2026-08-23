import type { NavLink, StatItem, MetricCard, TechSkill, ProjectItem, ExperienceItem, ServiceItem, EducationItem, CertificationItem } from '../types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Tentang', href: '#about' },
  { label: 'Fokus', href: '#services' },
  { label: 'Karya', href: '#work' },
  { label: 'Kontak', href: '#contact' },
];

export const STATS: StatItem[] = [
  { value: '3+', label: 'Thn Belajar' },
  { value: '5+', label: 'Proyek Selesai' },
];

export const METRIC_CARDS: MetricCard[] = [
  { value: '100%', label: 'Passion di Bidang IT' },
  { value: '10+', label: 'Teknologi Dipelajari' },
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
    title: "Sistem Penggajian Ayumi",
    category: "Sistem Informasi & Payroll",
    image: "/ayumi.png",
    alt: "Sistem Penggajian Ayumi",
    dataAlt:
      "A web project dashboard mockup featuring a customized payroll interface with soft matcha green accents. The dashboard manages freelancer payrolls and daily activity logs of staff in a highly structured, modern admin panel.",
    isLarge: true,
    actionText: "#Development",
    description:
      "Sistem pengelolaan penggajian freelancer serta pelaporan rekam kegiatan harian staff secara terpusat di Ayumi.",
  },
  {
    title: "Ringgit Catering",
    category: "Catering & E-Commerce",
    image: "/ringgit.png",
    alt: "Ringgit Catering Website",
    dataAlt:
      "A web platform for Ringgit Catering, featuring clean layouts of premium pork culinary options. The interface allows direct interactions, checkout, and negotiation flows between administrators and clients.",
    isLarge: false,
    description:
      "Website catering penjualan babi dengan konsep pembelian 2 arah langsung dari admin dan pembeli.",
    actionText: "#Development",
  },
  {
    title: "Website Politeknik Takumi",
    category: "Web Kampus",
    image: "/takumi.png",
    alt: "Web Kampus",
    dataAlt:
      "A clean, responsive corporate website mockup on a tablet screen, sitting on a light wooden desk next to a small matcha bowl. The screen displays a landing page for a sustainable tech company with large, elegant typography and minimalist imagery. The atmosphere is calm, organic, and professional, highlighted by soft morning sunlight.",
    isLarge: false,
    description:
      "Situs web resmi Politeknik Takumi yang menampilkan informasi akademik, program studi, dan kegiatan kampus dengan desain modern dan responsif.",
    actionText: "Kunjungi situs",
    actionLink: "https://takumi.ac.id/",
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

export const SERVICES: ServiceItem[] = [
  {
    icon: 'code',
    title: 'Web Development',
    description:
      'Suka membangun aplikasi web dari front-end hingga integrasi backend, memakai React, Laravel, dan database relasional.',
  },
  {
    icon: 'design_services',
    title: 'Implementasi UI/UX',
    description:
      'Tertarik menerjemahkan desain menjadi antarmuka yang rapi, konsisten, dan enak dipakai di berbagai perangkat.',
  },
  {
    icon: 'storage',
    title: 'Database & Backend',
    description:
      'Penasaran mendalami struktur basis data dan API agar alur data berjalan efisien, aman, dan mudah dikembangkan.',
  },
  {
    icon: 'auto_awesome',
    title: 'Eksplorasi Teknologi Baru',
    description:
      'Selalu ingin tahu dan mencoba tools, framework, maupun pendekatan baru untuk terus berkembang sebagai developer.',
  },
];

// TODO: ganti dengan data pendidikan & sertifikasi asli kamu
export const EDUCATION: EducationItem[] = [
  {
    period: '2023 - 2026',
    institution: 'Politeknik Takumi',
    program: 'Teknologi Informasi • D3',
    description:
      'Fokus pada pengembangan perangkat lunak, struktur data, basis data, dan rekayasa aplikasi berbasis web.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { name: 'Junior Web Developer', issuer: 'Penerbit', year: '2024' },
  { name: 'JLPT N4', issuer: 'Penerbit', year: '2024' },
  { name: 'TOEFL', issuer: 'Penerbit', year: '2024' },
  { name: 'iTEP', issuer: 'Penerbit', year: '2024' },
  { name: 'OTJ Training', issuer: 'Penerbit', year: '2024' },
];
