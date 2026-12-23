# Architecture

## Shape

This is one static React page built by Vite. There is no server, database,
router or API of our own. The only network integration is the quote form's
POST to FormSubmit.

- `index.html` is the Vite entry. It loads `src/main.tsx`, Google Fonts, the
  favicon and responsive hero preloads.
- `src/main.tsx` mounts React on `document.body`. There is intentionally no
  `#root` element.
- `src/App.tsx` owns the app shell and composes every section.
- Components live in `src/components/`.
- Global styling and theme variables live in `src/index.css`.
- Files in `public/` are copied to the build root unchanged.

## Page composition

`App` renders, in order:

1. `Navbar`
2. `main#main`
   - `HeroTitleSlide`
   - `PhotoStorySlide` (the held `photo-chapters` moment)
   - `PerspectivesSlide`
   - `ColorGradingSlide`
   - `AerialDroneSlide`
   - `FpvFlythroughsSlide`
   - `MappingSlide`
   - `HowWeWorkSlide`
3. `ClosingCallFooter`
4. `SampleGalleryModal`

The footer is outside `main` and is the closing section. The gallery modal is
app-level because the hero and gallery controls can open it.

## Navigation

There is no router. `Navbar` reports a `PageId` of `home`, `creations` or
`orders`, and `App.handleNavigate` scrolls to the matching section:

- `home` -> top of the page
- `creations` -> `#our-creations`
- `orders` -> `#orders` (the quote form)

`App` also tracks the active section from scroll position and passes it back to
the navbar. Navigation is therefore state plus anchor scrolling, not URL-based
pages.

Section ids are stable anchors:

| Id | Component |
| --- | --- |
| `perspectives` | `PerspectivesSlide` |
| `color-grading` | `ColorGradingSlide` |
| `our-creations` | `AerialDroneSlide` |
| `fpv-flythroughs` | `FpvFlythroughsSlide` |
| `3d-mapping` | `MappingSlide` |
| `how-we-work` | `HowWeWorkSlide` |
| `orders` | `ClosingCallFooter` |

## Theme

The default is light. `src/index.css` defines semantic CSS variables in
`:root` and overrides them under `.dark`. Tailwind maps those variables to
utility names such as `bg-page`, `text-ink` and `border-line`.

`index.html` runs a small inline script before React loads. It reads
`localStorage.theme`, falls back to the operating-system preference, and adds
`.dark` early to prevent a flash of the wrong theme. `App` keeps that class,
the `color-scheme`, `localStorage` and the `theme-color` meta tag in sync when
the user toggles the theme.

## Layout model

Every top-level section is a `.screen-section`:

- Mobile uses `min-height: 100svh` so long content can grow.
- From 1024px it is exactly `100svh` with `overflow: hidden`.
- It has one `.wrap` for content and optional direct-child media layers.
- Background media must be `img`, `picture`, `video` or `canvas`, absolutely
  positioned, full width, `z-index: 0`, and `aria-hidden` outside the hero.

`.wrap` is the single container: `min(100% - 2 * --gut, 1280px)`. The gutter is
24px, 48px from 640px and 80px from 1024px.

`.split-grid` is a one-column stack below 768px and a 12-column grid from
768px. Text sits in the left five columns; the visual starts on line 6 and runs
to the right edge.

`.section-flush` removes the bottom padding on sections that intentionally end
on the next seam. `.seam-sm` and `.seam` add back a small amount where a control
or card would otherwise touch the edge. `--padb` is a layout-tooling token that
declares the assumed bottom padding; it is `0` because the rhythm varies by
section.

## State

All state is client-side:

- `App`: active nav section, gallery open, theme.
- `Navbar`: mobile menu open.
- `ColorGradingSlide`: split position and image error.
- `CreationsDroneSlides`: video errors, active FPV clip and aerial pause state.
- `PerspectivesSlide` and `MappingSlide`: image error fallbacks.
- `OrdersSlides`: quote fields, selected services, validation, submit status
  and sent-order summary.
- `PhotoStorySlide`: mounts the `photo-chapters` moment loader once; the
  moment itself keeps its scroll state in the DOM.
- `SampleGalleryModal`: selected filter, lightbox item and focus handling.

No state is persisted except the theme.

## Build output

`bun run build` writes `dist/`. GitHub Pages publishes that folder. Treat it as
generated output: never edit or commit it.
