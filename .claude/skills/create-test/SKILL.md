---
name: create-test
description: Write Vitest and React Testing Library tests for the portfolio site. Use when adding or changing tests for a component or a src/lib function.
---

# Create test: $ARGUMENTS

Tests sit beside the code: `src/components/<Name>/<Name>.test.tsx`, `src/lib/<name>.test.ts`.

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Example from './index';

describe('Example', () => {
  it('calls onSelect when clicked', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<Example onSelect={onSelect} />);

    await user.click(screen.getByRole('button', { name: 'Select' }));

    expect(onSelect).toHaveBeenCalledOnce();
  });
});
```

- Test what a visitor sees or does; find elements by role or text, not by class.
- Mock only what jsdom lacks. `vitest.setup.ts` already covers `ResizeObserver` and `scrollIntoView`; `CommandMenu.test.tsx` shows how to mock `useRouter`.
- Tests in `src/lib` read the real files in `src/data`, so assert the shape and not today's content.
- Run one file with `npx vitest run <path>`, then `npm run test` and `npm run typecheck`.
