/** Identifier for a social profile shown on the site. */
export type SocialId = 'github' | 'instagram' | 'linkedin';

/** External social profile link. */
export interface SocialLink {
  /** Stable identifier used to choose the icon. */
  id: SocialId;
  /** Display name of the platform. */
  label: string;
  /** Account handle shown next to the platform name. */
  handle: string;
  /** Public profile URL. */
  url: string;
}
