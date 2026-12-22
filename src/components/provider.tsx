import { navigate } from 'astro:transitions/client';
import type { ReactNode } from 'react';
import { i18nProvider } from 'fumadocs-ui/i18n';
import { RootProvider } from 'fumadocs-ui/provider/astro';
import SearchDialog from '@/components/search';
import { translations } from '@/lib/layout.shared';

/** Props shared by React islands that wrap Fumadocs layouts. */
export interface ProviderProps {
  /** Current `Astro.url.pathname`. */
  pathname: string;
  /** Current `Astro.params`. */
  params: Record<string, string | undefined>;
  children?: ReactNode;
}

/**
 * Wraps children with Fumadocs providers, Indonesian UI translations, and static search.
 *
 * @param props - Pathname, route params, and children to provide for.
 * @returns The provider tree.
 */
export function Provider({ pathname, params, children }: ProviderProps) {
  return (
    <RootProvider
      pathname={pathname}
      params={params}
      navigate={navigate}
      i18n={i18nProvider(translations)}
      search={{ SearchDialog }}
    >
      {children}
    </RootProvider>
  );
}
