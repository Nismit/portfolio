# Portfolio

Personal site (nismit.me): Next.js App Router, Tailwind CSS v4, TypeScript,
exported as static files (`output: 'export'`). Vercel deploys `master` to
production.

## Commands

```bash
npm run dev
npm run lint        # Biome; `npm run lint:fix` applies safe fixes
npm run typecheck
npm run test
npm run build       # writes out/
npx serve out       # look at the build; `npm run start` fails with static export
```

Run lint, typecheck, test and build before committing. CI runs them on pull
requests only, so nothing checks a direct push to `master`.

## Where things are

- `src/app/`: pages. The root layout already renders `Header` and wraps every page in `<main>` (`_components/MainContainer.tsx`).
- `src/components/<Name>/index.tsx`: shared components, tests beside them.
- `src/data/`: `projects.json`, `social.json` and `snippets/*.md`.
- `src/lib/api.ts` reads the snippets; `transpiler.ts` turns their Markdown into HTML.
- `src/styles.css`: Tailwind's `@theme` (colours, font, sizes). There is no `tailwind.config`.

Some things are listed in more than one place:

- **Page:** also add it to the items in `src/components/CommandMenu/CommandMenu.tsx`, the site's only navigation.
- **Project with a detail page:** an entry in `projects.json` makes `/projects/<id>`; `src/app/projects/page.tsx` links to it by hand.
- **Social link:** `social.json`, the icon map in `src/components/Social/index.tsx`, and the command menu.
- **Snippet language:** `transpiler.ts` highlights only JavaScript, TypeScript, CSS and markup; register any other there.

## Conventions

- Static export: every dynamic route needs `generateStaticParams`; no cookies, headers or other request-time features. Images are unoptimized.
- Server Components by default; `'use client'` only for state, effects, events or browser APIs.
- `type` rather than `interface`, and `import type` for types. Avoid `any`; `transpiler.ts` uses it for syntax tree nodes.
- Text goes through `Typography` (`variant` for the look, `component` for the tag). Other styling is Tailwind classes in `className`.
- Import from `src/` as `@/...`.

## Git

- Work on `master`. Commit once the checks pass, one understandable change per commit; ask before pushing, since that deploys.
- English messages in Conventional Commits form (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`).
- Dependabot opens dependency updates daily, and minor and patch ones merge by themselves: pull before starting.
