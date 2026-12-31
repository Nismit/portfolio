---
name: create-component
description: Add a shared React component to the portfolio site. Use when asked for a new component under src/components.
---

# Create component: $ARGUMENTS

First check whether `Typography`, `ListItem` or `Icons` already covers it. A component used by one route only goes in that route's `_components/` instead.

Create `src/components/<Name>/index.tsx`, in the form the others have:

```tsx
import type { FC } from 'react';
import Typography from '@/components/Typography';

type Props = {
  title: string;
};

const Example: FC<Props> = ({ title }) => {
  return (
    <div className="flex gap-4 border-t border-primary-fade">
      <Typography variant="title">{title}</Typography>
    </div>
  );
};

export default Example;
```

- Default export. `CommandMenu` and `Icons`, which hold several components, use named ones.
- Style with Tailwind classes in `className`, and the colours from `@theme` in `src/styles.css` (`text-primary`, `border-primary-fade`, ...).
- Add `'use client'` only for state, effects, events or browser APIs.
- Add `<Name>.test.tsx` beside it; see the `create-test` skill.
