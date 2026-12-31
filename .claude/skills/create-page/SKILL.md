---
name: create-page
description: Add a page or route to the portfolio site. Use when asked for a new page, section or URL under src/app.
---

# Create page: $ARGUMENTS

1. Create `src/app/<route>/page.tsx`. The root layout already gives it the header and `<main>`, so return the content only:

```tsx
import type { Metadata } from 'next';
import Typography from '@/components/Typography';

export const metadata: Metadata = {
  title: 'Page', // the root layout appends the site name
  description: 'One sentence about the page',
};

export default function ExamplePage() {
  return (
    <>
      <Typography variant="headline" component="h1" margin={[0, 0, '4rem', 0]}>
        Page
      </Typography>
      <Typography variant="body" component="p">
        ...
      </Typography>
    </>
  );
}
```

2. Add it to the items in `src/components/CommandMenu/CommandMenu.tsx` (group `Pages`, an unused shortcut letter). The command menu is the only navigation. Update its test if it lists the pages.
3. For a dynamic route, export `generateStaticParams` and await `params`, which is a Promise. `src/app/projects/[id]/page.tsx` is the example to follow.
4. Run `npm run build` and check that the route is in its list. Then run lint, typecheck and test.

The site is a static export: no `loading.tsx`, request-time data, cookies or headers.
Content sits in a 70ch column; the class `full-bleed` on a direct child spans the full width.
