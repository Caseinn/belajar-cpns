import type { Bidang } from '@/types/bidang';

/** Ordered list of the six Bidang in SKB Prakom. */
export const BIDANG: readonly Bidang[] = [
  {
    slug: 'it-enterprise',
    title: 'IT Enterprise',
    description:
      'Arsitektur enterprise, tata kelola TI, proses bisnis, integrasi, dan portofolio TI.',
    jabatan: ['ahli-pertama'],
  },
  {
    slug: 'manajemen-layanan-ti',
    title: 'Manajemen Layanan TI',
    description:
      'Desain layanan, operasi layanan, service desk, pengukuran, dan peningkatan layanan.',
    jabatan: ['ahli-pertama', 'terampil'],
  },
  {
    slug: 'pengelolaan-data',
    title: 'Pengelolaan Data',
    description: 'Tata kelola data, arsitektur data, basis data, kualitas, keamanan, dan analitik.',
    jabatan: ['ahli-pertama', 'terampil'],
  },
  {
    slug: 'manajemen-risiko-ti',
    title: 'Manajemen Risiko TI',
    description: 'Identifikasi, penilaian, perlakuan, dan pemantauan risiko teknologi informasi.',
    jabatan: ['ahli-pertama'],
  },
  {
    slug: 'infrastruktur-ti',
    title: 'Infrastruktur TI',
    description: 'Jaringan, server, penyimpanan, pusat data, cloud, dan keamanan infrastruktur.',
    jabatan: ['ahli-pertama', 'terampil'],
  },
  {
    slug: 'sistem-informasi-dan-multimedia',
    title: 'Sistem Informasi dan Multimedia',
    description: 'SDLC, arsitektur aplikasi, UI/UX, multimedia digital, dan manajemen proyek SI.',
    jabatan: ['ahli-pertama', 'terampil'],
  },
];
