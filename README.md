# Task 4 — Design token system

A `theme.ts` of role-named tokens (colours, space, radius, size, type, fonts) and
three existing components refactored to read from it instead of hardcoded values:

- `InvestHeader.tsx` — colours, space, radius, size, type (+ platform shadow)
- `TaskTabBar.tsx` — colours, space, radius, size, type.micro
- `PlatformCard.tsx` — colours, space, radius, size, type (+ platform shadow)

The screen renders every token (colour swatches, spacing ramp, radius, type scale,
sizes) and the three components themselves, so the refactor is visible on its own.
No colour, spacing step, radius, size or text style is hardcoded inside the
components.

## Run

```bash
npm install
npm start          # then press i (iOS sim), a (Android emulator), or w (web)
```
