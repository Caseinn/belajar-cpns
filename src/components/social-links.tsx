import { GithubLogo, InstagramLogo, LinkedinLogo, type Icon } from '@phosphor-icons/react';
import type { LinkItemType } from 'fumadocs-ui/layouts/shared';
import { SOCIAL_LINKS } from '@/lib/socials';
import type { SocialId } from '@/types/social';

const SOCIAL_ICONS: Record<SocialId, Icon> = {
  github: GithubLogo,
  instagram: InstagramLogo,
  linkedin: LinkedinLogo,
};

/** Sidebar icon links for the docs layout. */
export const SOCIAL_LINK_ITEMS: LinkItemType[] = SOCIAL_LINKS.map((social) => {
  const SocialIcon = SOCIAL_ICONS[social.id];

  return {
    type: 'icon',
    url: social.url,
    text: social.label,
    label: `${social.label} ${social.handle}`,
    icon: <SocialIcon size={18} weight="bold" aria-hidden="true" />,
    external: true,
    on: 'menu',
  };
});

/** Props for the social profiles footer navigation. */
export interface SocialLinksProps {
  /** Optional extra classes for layout spacing. */
  className?: string;
}

/**
 * Renders compact icon-only social profile links with Phosphor icons.
 *
 * @param props - Optional className for layout spacing.
 * @returns A navigation list of social profile links.
 */
export function SocialLinks({ className = '' }: SocialLinksProps) {
  return (
    <nav aria-label="Media sosial" className={`flex items-center gap-1 ${className}`.trim()}>
      {SOCIAL_LINKS.map((social) => {
        const SocialIcon = SOCIAL_ICONS[social.id];

        return (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label={`${social.label} ${social.handle}`}
            title={`${social.label}: ${social.handle}`}
            className="inline-flex size-9 items-center justify-center rounded-lg text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring"
          >
            <SocialIcon size={20} aria-hidden="true" />
          </a>
        );
      })}
    </nav>
  );
}
