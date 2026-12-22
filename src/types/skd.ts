/** Identifier for an SKD component slug used in docs URLs. */
export type SkdKomponenSlug = 'twk' | 'tiu' | 'tkp';

/** One component of the SKD test. */
export interface SkdKomponen {
  /** URL-safe identifier for the component. */
  slug: SkdKomponenSlug;
  /** Short uppercase code shown on cards. */
  code: string;
  /** Full display name. */
  title: string;
  /** Short summary of the component scope. */
  description: string;
}
