/** Identifier for a Bidang slug used in docs URLs. */
export type BidangSlug =
  | 'it-enterprise'
  | 'manajemen-layanan-ti'
  | 'pengelolaan-data'
  | 'manajemen-risiko-ti'
  | 'infrastruktur-ti'
  | 'sistem-informasi-dan-multimedia';

/** Identifier for a Jabatan in SKB Prakom. */
export type JabatanId = 'ahli-pertama' | 'terampil';

/** Learning area tested in SKB Prakom. */
export interface Bidang {
  /** URL-safe identifier for the Bidang. */
  slug: BidangSlug;
  /** Display name shown in navigation and cards. */
  title: string;
  /** Short summary of the Bidang scope. */
  description: string;
  /** Jabatan that includes this Bidang in SKB Prakom. */
  jabatan: readonly JabatanId[];
}
