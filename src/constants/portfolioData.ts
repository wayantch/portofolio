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
    yearRange: "Agustus 2024 - Agustus 2025",
    tagClass: "text-primary bg-primary-fixed",
    title: "Information Technology Coordinator",
    company: "Politeknik Takumi",
    description:
      "Mengembangkan dan mengelola website berbasis WordPress untuk PT Minori, mencakup setup situs, optimasi SEO, hingga koordinasi konten dan teknis antara tim developer dan klien.",
    alignLeft: true,
  },
  {
    yearRange: "Februari 2025 - Juli 2025",
    tagClass: "text-secondary bg-secondary-container",
    title: "Student",
    company: "Nusantara Data Center Academy",
    description:
      "Mengikuti pelatihan intensif seputar operasional dan infrastruktur data center sebagai bekal untuk terjun ke industri data center.",
    alignLeft: false,
  },
  {
    yearRange: "Agustus 2025 - Januari 2026",
    tagClass: "text-primary bg-primary-fixed",
    title: "Support Engineer",
    company: "Pure Data Centres Group • IRIS 2 Project – ST Telemedia GDC",
    description:
      "Berpartisipasi dalam Integrated Systems Test (IST) untuk memverifikasi seluruh sistem data center beroperasi dan terintegrasi dengan baik, serta melakukan monitoring dan water treatment pada sistem chiller demi menjaga performa pendinginan tetap optimal.",
    alignLeft: true,
  },
  {
    yearRange: "Juni 2026 - Sekarang",
    tagClass: "text-secondary bg-secondary-container",
    title: "Commissioning Electrical - FOD Inspector",
    company: "Jaya Karya Integrasi",
    description:
      "Menjalankan proses commissioning kelistrikan dan FOD inspection pada proyek data center di Bekasi.",
    alignLeft: false,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    icon: 'code',
    title: 'Web Development',
    description:
      'Suka membangun aplikasi web dari front-end hingga integrasi backend, memakai React, Laravel, dan database relasional.',
    category: 'it',
  },
  {
    icon: 'design_services',
    title: 'Implementasi UI/UX',
    description:
      'Tertarik menerjemahkan desain menjadi antarmuka yang rapi, konsisten, dan enak dipakai di berbagai perangkat.',
    category: 'it',
  },
  {
    icon: 'storage',
    title: 'Database & Backend',
    description:
      'Penasaran mendalami struktur basis data dan API agar alur data berjalan efisien, aman, dan mudah dikembangkan.',
    category: 'it',
  },
  {
    icon: 'auto_awesome',
    title: 'Eksplorasi Teknologi Baru',
    description:
      'Selalu ingin tahu dan mencoba tools, framework, maupun pendekatan baru untuk terus berkembang sebagai developer.',
    category: 'it',
  },
  {
    icon: 'bolt',
    title: 'Commissioning Kelistrikan',
    description:
      'Terlibat langsung dalam proses electrical commissioning dan FOD inspection pada proyek data center berskala besar.',
    category: 'datacenter',
  },
  {
    icon: 'monitoring',
    title: 'Integrated Systems Test (IST)',
    description:
      'Berpartisipasi dalam pengujian dan verifikasi integrasi seluruh sistem data center melalui aktivitas on-site.',
    category: 'datacenter',
  },
  {
    icon: 'ac_unit',
    title: 'Cooling & Chiller System',
    description:
      'Melakukan monitoring serta water treatment pada sistem chiller untuk menjaga performa pendinginan tetap optimal.',
    category: 'datacenter',
  },
  {
    icon: 'groups',
    title: 'Koordinasi & Kepemimpinan Proyek',
    description:
      'Mengasah project coordination dan leadership development melalui pengalaman lapangan di industri data center.',
    category: 'datacenter',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2023 - 2026',
    institution: 'Politeknik Takumi',
    program: 'Teknologi Informasi • D3',
    description:
      'Fokus pada pengembangan perangkat lunak, struktur data, basis data, dan rekayasa aplikasi berbasis web.',
  },
];

// Data sertifikat diambil langsung dari berkas di public/sertifikasi/
export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'JLPT N4',
    issuer: 'The Japan Foundation & Japan Educational Exchanges and Services',
    year: '2025',
    image: '/sertifikasi/jlpt-n4.jpeg',
  },
  {
    name: 'TOEFL Prediction Test',
    issuer: 'Central Course',
    year: '2025',
    image: '/sertifikasi/toefl.jpeg',
  },
  {
    name: 'Fasilitator Bunkasai PGMP ke-21',
    issuer: 'PGMP Bahasa Jepang Jabodetabek & The Japan Foundation',
    year: '2025',
    image: '/sertifikasi/facilitator-bunkasai-pgmp-21.jpeg',
  },
  {
    name: 'On-The-Job Training',
    issuer: 'PT. Indocorr Packaging Cikarang',
    year: '2021',
    image: '/sertifikasi/on-the-job-training-indocorr.jpeg',
  },
  {
    name: 'Junior Web Design',
    issuer: 'Politeknik LP3I Jakarta',
    year: '2023',
    image: '/sertifikasi/junior-web-design.jpeg',
  },
  {
    name: 'Sertifikat Kompetensi TKJ (UKK)',
    issuer: 'SMK Binamitra & PT. Cipta Tekno Mandiri',
    year: '2023',
    image: '/sertifikasi/sertifikat-kompetensi-tkj.jpeg',
  },
  {
    name: 'Animasi (Adobe Flash)',
    issuer: 'Politeknik LP3I Jakarta',
    year: '2022',
    image: '/sertifikasi/animasi-adobe-flash.jpeg',
  },
  {
    name: 'Peringkat 3 - Penilaian Akhir Semester',
    issuer: 'SMK Binamitra',
    year: '2022',
    image: '/sertifikasi/peringkat-3-pas.jpeg',
  },
  {
    name: 'Achievement Motivation Training',
    issuer: 'Politeknik LP3I Jakarta & Global Edu Performa',
    year: '2023',
    image: '/sertifikasi/achievement-motivation-training.jpeg',
  },
  {
    name: 'Fundamental Electronics Berbasis Project',
    issuer: 'Sekolah Tinggi Teknologi Duta Bangsa',
    year: '2022',
    image: '/sertifikasi/fundamental-electronics-project.jpeg',
  },
  {
    name: 'DCT - Facilities Management',
    issuer: 'DCD Academy',
    year: '2026',
    image: '/sertifikasi/dct-facilities-management-badge.png',
  },
  {
    name: 'Data Center Design Basics',
    issuer: 'Nusantara Data Center Academy',
    year: '2025',
    file: '/sertifikasi/ndca-data-center-design.pdf',
  },
  {
    name: 'Data Center Infrastructure Basics',
    issuer: 'Nusantara Data Center Academy',
    year: '2025',
    file: '/sertifikasi/ndca-infrastructure-basic.pdf',
  },
  {
    name: 'Critical Power Basics',
    issuer: 'Nusantara Data Center Academy',
    year: '2025',
    file: '/sertifikasi/ndca-critical-power-basics.pdf',
  },
  {
    name: 'Critical Cooling Basics',
    issuer: 'Nusantara Data Center Academy',
    year: '2025',
    file: '/sertifikasi/ndca-critical-cooling-basics.pdf',
  },
  {
    name: 'Critical Safety Basics',
    issuer: 'Nusantara Data Center Academy',
    year: '2025',
    file: '/sertifikasi/ndca-critical-safety-basics.pdf',
  },
];
