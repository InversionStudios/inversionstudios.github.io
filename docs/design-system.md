# Design system

## Stack

Tailwind CSS 4 is loaded with `@import "tailwindcss"` in `src/index.css`.
There is no `tailwind.config.js`: theme values are declared in CSS with
`@theme` and `@theme inline`.

Components mostly use Tailwind utilities. The custom classes in `index.css`
cover shared layout contracts and effects that are awkward to express inline.

## Color and theme tokens

Semantic variables are defined twice:

- `:root` for light mode
- `.dark` for dark mode

Tailwind maps them to utilities:

| Utility family | Variable |
| --- | --- |
| `page` | `--bg` |
| `surface`, `surface-2` | `--surface`, `--surface-2` |
| `field` | `--field` |
| `ink`, `soft`, `muted` | `--ink`, `--soft`, `--muted` |
| `line`, `line-strong` | `--line`, `--line-strong` |
| `accent`, `accent-hover`, `accent-ink`, `accent-tint` | `--accent*` |
| `copper`, `copper-soft`, `sand` | `--copper*`, `--copper-soft`, `--sand` |

Use these tokens instead of raw colors for page UI. Media overlays and
intentionally photographic grounds may still use white/black opacity classes.
The theme is toggled by adding `.dark` to `<html>`.

## Typography

- Sans: Plus Jakarta Sans
- Serif: Instrument Serif (display headings and the hero wordmark)
- Mono: JetBrains Mono
- Fonts are loaded from Google Fonts in `index.html`.
- Section headings use `.section-heading`: fluid serif `clamp(2.35rem,
  4.2vw, 3.75rem)`, weight 400, tight tracking and balanced wrapping.
- Base headings inherit the display stack; body copy is generally 16px with
  1.5 line height.

## Layout primitives

### `.wrap`

The single container for the header, every section and the footer:

```css
width: min(100% - 2 * var(--gut), 1280px);
margin-inline: auto;
```

`--gut` is 24px, 48px from 640px, and 80px from 1024px.

### `.screen-section`

- Flex column, full width.
- Mobile: `min-height: 100svh`, top 80px, bottom 64px.
- 640px: top 88px, bottom 72px.
- 1024px: fixed `height: 100svh`, top 96px, bottom 72px, clipped overflow.
- Must contain exactly one in-flow `.wrap`.

### `.section-flush`, `.seam-sm`, `.seam`

These deliberately tune the bottom edge of sections that meet another section.
Do not simplify them away without rechecking rhythm at every target width.
`--padb` declares the bottom-padding assumption used by layout tooling.

### `.split-grid`

- Below 768px: one column.
- From 768px: 12 columns, 24px gap, stretched rows.
- `.split-left` spans columns 1-5.
- `.split-right` starts on line 6 and runs to the right edge.

Splits are top-aligned, text left and visual right. Keep them edge to edge on the
container.

### The photo story

`PhotoStorySlide` is the page's held `photo-chapters` moment. It is three
screens tall while live, with a sticky one-screen stage; the loader in
`public/assets/moments/` links the moment CSS and mounts it from
`[data-moment="photo-chapters"]`. Reduced motion and short screens fall back to
the chapters standing side by side. Do not rename its `mo-ph__*` classes or
`data-moment` attributes.

### `.hero-photo`, `.mapping-wire`

These are masked media treatments. The masks differ on phone and desktop. Keep
the media underneath them full-bleed where the layer contract requires it.

## Components and motion

- `.hover-lift`: small lift on devices with a real pointer.
- `.media-zoom`: slow image scale on group hover.
- `.menu-drop`: mobile menu entrance.
- `.fpv-clip`: crossfade between the aerial and FPV clips.
- Hero entrance uses `heroLineRise`, `heroFadeUp` and `heroSettle`.
- `prefers-reduced-motion` disables or reduces all of the above.

Animations should not change layout, and scrolling must not trigger a reveal
that hides content first.

## Interaction rules

- One primary filled action and one secondary outlined action per area.
- Minimum 44px touch targets.
- Focus states use a visible 2px outline with offset.
- Buttons that toggle something expose `aria-pressed` or `aria-expanded`.
- Videos that keep moving need a pause control.
- Pictures that convey content have alt text; decorative layers are
  `aria-hidden`.

## Form styling

The quote form uses the same tokens as the rest of the page:

- Inputs: `bg-field`, `border-line-strong`, focus `border-accent`.
- Errors: red-700 in light mode, red-400 in dark mode.
- Service choices: a native checkbox input is visually hidden; the label
  renders a custom check mark and the selection state is exposed by the
  checkbox and the label's focus ring.
- The submit button is the primary filled style.
- The status line is `role="status"` and the error box is `role="alert"`.

## Accessibility checklist

- Skip link is the first Tab stop.
- Heading order is h1 in the hero, then one h2 per section.
- Icon-only controls have accessible names.
- Color is not the only indicator of selected services.
- Color-grading comparison is a keyboard-operable slider with arrow, Home and
  End keys.
- Dialogs trap and restore focus.
- Text and controls remain legible in light and dark themes.
