# Testing and quality

## Required commands

```bash
bun run lint
bun run build
```

`bun run lint` and `bun run typecheck` are the same `tsc --noEmit` check. The
build also catches Vite and Tailwind errors.

Before shipping, run both in that order:

```bash
bun run lint && bun run build
```

There is no unit-test runner in this repository.

## Previewing the production build

```bash
bun run build
bun run preview
```

The preview server uses Vite's default port unless one is passed. Do not confuse
it with the dev server, which is pinned to port 3000.

## Responsive matrix

Check at least these widths:

| Width | What it represents |
| --- | --- |
| 1440 | Desktop |
| 1024 | Small desktop / landscape tablet |
| 820 | Tablet portrait |
| 768 | Tablet breakpoint where splits become two columns |
| 390 | Phone |
| 320 | Narrow phone |

At each width check:

- No horizontal scrollbar.
- Nav items stay inside the bar.
- The fixed nav never covers the hero picture or text.
- Every section is one or two screens tall where that rule applies.
- Splits are top-aligned, text left and visual right.
- Cards in a row share a height and fill the row.
- No picture is empty, stretched or clipped incorrectly.
- Footer content fits without overlapping.

## Theme checks

Toggle both themes and check:

- Navbar, page, surface and field contrast.
- Form labels, borders, errors and status text.
- Gallery modal and lightbox.
- Video overlays and button contrast.
- The theme survives a reload (`localStorage.theme`).

## Keyboard and screen reader checks

1. Press Tab from the top: the skip link is first.
2. Walk the nav, hero, color-grading slider, FPV controls, gallery and form.
3. Confirm a visible focus ring at every stop.
4. Operate the color-grading slider with Left/Right/Home/End.
5. Toggle every service checkbox with Space.
6. Open and close the mobile menu and gallery; focus should return.
7. Submit the form with invalid and valid values.

## Form test cases

See [forms.md](forms.md#testing-the-form) for the full list. The short version:

- invalid email
- no service
- valid submission
- network failure
- pending FormSubmit activation
- success and "send another"

## Motion and media

- Enable reduced motion and reload: videos should fall back to posters and
  entrance animations should be suppressed.
- Pause the aerial video and confirm the icon/label changes.
- Throttle the network and confirm the hero frame is not left empty.
- Check that videos are not visibly upscaled beyond their source width. The
  FPV clips are 960px, so they are already near the limit at desktop.

## Design checker artifacts

If you use the local design-taste checker, its reports, screenshots and Chrome
profiles belong under `.taste-skill/`. That folder is local output and should
stay untracked.
