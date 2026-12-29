# AGENTS.md

## Repo

- Single-page React 19 + Vite 8 + Tailwind CSS 4 marketing site for a real-estate photo/video studio. There is no backend; it is deployed as a static GitHub Pages site.
- Use Bun (`bun.lock` is the package-manager source of truth); do not switch to npm, yarn or pnpm.
- `index.html` loads `src/main.tsx`; React mounts on `document.body`, not `#root`.
- Long-form notes live in `docs/README.md`.

## Commands

- Install: `bun install`
- Dev server: `bun run dev` (port 3000)
- Typecheck/lint: `bun run lint` (same as `bun run typecheck`: `tsc --noEmit`)
- Build: `bun run build`
- Preview build: `bun run preview`
- Clean: `bun run clean`
- Before finishing: `bun run lint && bun run build`

## Structure that matters

- `src/App.tsx` composes the page in order: Hero, photo story, Perspectives, StatementMoment, Color grading, Aerial and FPV showcase, 3D mapping, How we work, then `ClosingCallFooter`; the gallery modal is app-level.
- Navigation is state-based (`PageId: home | creations | orders`) and scrolls to section ids. There is no router.
- Every `main > section` and `footer.closing` must have exactly one in-flow `.wrap`. Background media is a direct child layer beside it; do not add a second wrapper or in-flow sibling.
- Section ids are the anchors: `photo-story`, `perspectives`, `color-grading`, `our-creations`, `3d-mapping`, `how-we-work`, `orders`.
- Theming lives in `src/index.css` (`:root` light, `.dark` dark); `localStorage.theme` is read by an inline script in `index.html` to avoid a flash.
- Assets under `public/assets/` are copied as-is and referenced by absolute `/assets/...` URLs. `dist/` is generated; never edit or commit it.

## Gotchas

- The quote form is in `OrdersSlides.tsx` and posts to FormSubmit with an opaque endpoint token, not the inbox address. `VITE_FORM_ENDPOINT` overrides the endpoint. The recipient inbox must activate FormSubmit once; see `docs/forms.md`.
- Do not put the hero photo at the page top: the fixed 72px nav must not cover it. The hero has `pt-[72px]` and the picture starts below the bar.
- Preserve the hero's portrait/landscape `<picture>` art direction and srcsets. Replacing them with one wide image causes mobile upscaling.
- Keep video sources at least as wide as their rendered frame; the aerial MP4 is already a 1440x900 crop.
- `.screen-section`, `.section-flush`, `.seam*` and `.split-grid` are deliberate layout contracts across breakpoints. Check 1440, 1024, 820, 768 and 390 before changing them.
- `PhotoStorySlide` mounts the `photo-chapters` moment from `public/assets/moments/`. Keep its `data-moment` markup and the loader files together; it intentionally holds for three screens.
- `.taste-skill/` is local checker output; leave it untracked.
