# AGENTS.md

Guidance for coding agents working in this repository.

## Project

Ornito: a Vue 3 + Tailwind v4 design system for the deskevinmendez dashboards
(DteSales, Gento Fit, Rutely, trafic-analytics). It ships as a library built to
`dist/` and is installed by the apps from GitHub release tags.

## Commands

```bash
pnpm test          # vitest
pnpm lint          # oxlint (pre-push hook)
pnpm build:lib     # fast build, no .d.ts
pnpm build:types   # full build with .d.ts (CI)
pnpm storybook     # component stories on :6006
pnpm docs:dev      # VuePress docs
```

## Token conventions

- Colors live in three layers in `src/tokens.css`: primitives (`--ds-color-{palette}`
  key colors and shades, the only raw colors) → semantic borders → component tokens.
  Values only point downwards. `src/theme.css` maps them to Tailwind colors.
- Component tokens follow `--ds-color-{component}-{element…}-{property}-{state…}-{mode}`;
  every one has a `-light` and a `-dark` value and templates use both
  (`bg-card-bg-light dark:bg-card-bg-dark`).
- Never hardcode colors or Tailwind palette names in components: add a token.
- User-facing texts are props with Spanish defaults.

## Design guidelines

Apply to every component, story, docs page and view.

**Corner radius and shapes**

1. Use different corner radii for components of different sizes.
2. Derive inner radii from the outer one: inner radius = outer radius − the spacing
   between them.
3. Don't make all buttons and tags pill-shaped.
4. Keep the radius consistent across components of the same type.

**Spacing and white space**

5. Prefer these pixel spacings: 4, 8, 12, 16, 24, 32, 48 (Tailwind `1`, `2`, `3`,
   `4`, `6`, `8`, `12`).
6. Spacing within a group is smaller than spacing between groups.
7. Text never sits flush against a card's edges.
8. Avoid large areas of pointless white space.

**Alignment and layout**

9. Strictly align headings, body text, icons and buttons.
10. Standardize icon size, stroke weight and the gap between icon and text.
11. Use indentation to distinguish menu levels.
12. Don't turn all content into cards of the same size.

Inputs, selects and buttons share the same height: 44px, or 40px for the small size.
Sides are `px-3.5` (14px) in buttons and `px-4` in inputs.

**Typography and information hierarchy**

13. Every section needs one clear visual focal point.
14. Don't bold all the text at once.
15. De-emphasize secondary text, but keep it clearly readable.
16. Highlight key numbers and align numbers consistently.

**Color and decoration**

17. Don't default to blue-purple gradients and glow effects.
18. Don't give every icon a colored background.
19. Reduce nested cards and redundant borders.
20. Keep shadows soft and natural; avoid heavy ones.
21. Never rely on color alone to distinguish states: add text, an icon or a shape.

**Product identity**

22. Avoid cookie-cutter homepage templates.
23. Choose the design style from the product's purpose.
24. Use real content; don't make up data or features.
25. Keep the brand, typography and interaction style consistent.

### Visual check before delivery

Required for any change that affects how the UI looks. Reading the code is not enough
to call it done.

1. Open it in a real browser (Storybook for components) and take actual screenshots at
   computer, tablet and phone sizes.
2. Check each one for corner radius, spacing, alignment, visual focal points,
   decoration, information density, color, multi-screen adaptation and product identity.
3. Fix every issue found, then take new screenshots and check again.

## Releases

`.github/workflows/build.yml` runs lint and tests on every pull request and push to
`main`. On `main`, only if they pass, it builds, publishes the package to the `builds` branch and creates `v<package.json version>` if that
release doesn't exist. Bump `version` in `package.json` to ship; never create `v*`
tags by hand.

## Skill

The `ornito-vue` skill for this library lives in a separate repository: `DesKevinMendez/skills` (folder `ornito-vue/`).

## Commits

- Convention: `type: emoji (Scope) description`, e.g. `feat: 🎸 (tokens) …`,
  `fix: 🐛`, `chore: 🤖`, `refactor: 💡`, `style: 💄`, `docs: ✏️`.
- Never add `Co-Authored-By` trailers or any other agent attribution to commit
  messages.
