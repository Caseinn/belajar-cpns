import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { DefaultNotFound } from 'fumadocs-ui/layouts/home/not-found';
import { Provider, type ProviderProps } from '@/components/provider';
import { baseOptions } from '@/lib/layout.shared';

/**
 * React island that wraps home page content with the Fumadocs home layout.
 *
 * @param props - Provider props plus children content.
 * @returns The home layout tree.
 */
export function Home({ children, ...props }: ProviderProps) {
  return (
    <Provider {...props}>
      <HomeLayout {...baseOptions()}>{children}</HomeLayout>
    </Provider>
  );
}

/**
 * Renders the localized not-found page inside the home layout.
 *
 * @param props - Provider props from the 404 page.
 * @returns The not-found layout tree.
 */
export function NotFound(props: ProviderProps) {
  return (
    <Home {...props}>
      <DefaultNotFound />
    </Home>
  );
}
