# Fumadocs

This site is built with [Fumadocs](https://fumadocs.dev) on Astro. The APIs and conventions of Fumadocs may differ from your training data, so check its docs for the task at hand:

- Writing pages: https://fumadocs.dev/docs/astro/markdown.md
- Organizing pages and folders: https://fumadocs.dev/docs/astro/page-conventions.md
- Customizing the UI: https://fumadocs.dev/docs/astro/guides/customize-ui.md
- Changing the theme and colors: https://fumadocs.dev/docs/ui/theme.md
- Upgrading Fumadocs: https://fumadocs.dev/docs/astro/upgrade.md
- Other tasks: https://fumadocs.dev/llms.txt lists every docs page.

# Code conventions

## Principles

- Follow SOLID, DRY, and KISS. Prefer small, single-purpose functions and reuse existing helpers instead of duplicating logic. Do not over-engineer abstractions before they are needed.

## Folder structure

- Shared helpers and utilities go in `src/lib/`.
- Shared TypeScript types and interfaces go in `src/types/`.
- React hooks go in `src/hooks/`.
- Components go in `src/components/`.
- Do not place helpers, types, or hooks inside page or component files when they are reusable.

## TSDoc

Every exported function, type, and component must have a proper TSDoc block using `/** ... */`. Include a summary, and use `@param`, `@returns`, and `@example` when relevant.

### Best

```ts
/**
 * Builds the public URL for a docs page image.
 *
 * @param slugs - Page slug segments.
 * @param locale - Optional page locale.
 * @returns The absolute image URL.
 *
 * @example
 * getPageImageUrl({ slugs: ['index'], locale: 'en' });
 */
export function getPageImageUrl(slugs: string[], locale?: string) {
  return `/${slugs.join('/')}/image.webp${locale ? `?locale=${locale}` : ''}`;
}
```

### Bad

```ts
// Builds the URL
export function getPageImageUrl(slugs: string[], locale?: string) {
  return `/${slugs.join('/')}/image.webp`;
}
```

## Comments

- Do not add inline comments (`// ...`, `/* ... */`) inside code. Explain intent through clear names, small functions, and TSDoc on exported symbols.
- Never leave commented-out code.

## Icons

- Use Phosphor icons only (`@phosphor-icons/react`). Do not mix in other icon libraries or hand-rolled SVGs for UI icons.

## Git commits

- Subject only, 3-5 words, no body, no trailing period.
- Prefix with the type: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`, `style:`, `test:`.
- Examples: `feat: add docs search`, `fix: correct mobile layout`, `docs: update guide`.
- Bad: `Update some stuff and fix things` or a commit with a multi-paragraph body.

## Pre-commit

- Prettier formats staged files via `lint-staged` in the Husky `pre-commit` hook. Do not bypass hooks unless explicitly requested.
- Run `bun run types:check`, `bun run lint`, and `bun run format:check` before finishing work when relevant.
