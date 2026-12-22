import type { SkdKomponen } from '@/types/skd';

/** Ordered list of the three components in SKD. */
export const SKD_KOMPONEN: readonly SkdKomponen[] = [
  {
    slug: 'twk',
    code: 'TWK',
    title: 'Tes Wawasan Kebangsaan',
    description: 'Nasionalisme, integritas, bela negara, pilar negara, dan bahasa Indonesia.',
  },
  {
    slug: 'tiu',
    code: 'TIU',
    title: 'Tes Intelegensia Umum',
    description: 'Kemampuan verbal, numerik, dan figural beserta jurus hitung cepat.',
  },
  {
    slug: 'tkp',
    code: 'TKP',
    title: 'Tes Karakteristik Pribadi',
    description: 'Enam aspek pelayanan publik sampai anti radikalisme dengan urutan emas.',
  },
];
