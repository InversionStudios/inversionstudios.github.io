# Inversion Studios documentation

This folder is the working reference for the site. It explains how the page is
put together, how the quote form is wired, and what to verify before shipping.

| Document | What it covers |
| --- | --- |
| [architecture.md](architecture.md) | App shell, section order, navigation, theme and rendering flow |
| [forms.md](forms.md) | Quote form behavior, FormSubmit activation and endpoint changes |
| [assets.md](assets.md) | Asset folders, responsive images, video constraints and optimization |
| [design-system.md](design-system.md) | Tailwind theme tokens, layout primitives, typography and accessibility |
| [testing-and-quality.md](testing-and-quality.md) | Commands, responsive matrix, form cases and manual checks |
| [deployment.md](deployment.md) | GitHub Pages workflow, environment variables and release steps |

## Fast start

```bash
bun install
bun run dev
```

The dev server runs at <http://localhost:3000>.

## Non-negotiables

- Use Bun; `bun.lock` is the lockfile.
- Run `bun run lint && bun run build` before finishing.
- Keep the hero picture below the fixed 72px navigation bar.
- Keep one in-flow `.wrap` per section.
- Never edit or commit `dist/`.
- The quote form is not fully live until FormSubmit is activated for the
  recipient inbox. See [forms.md](forms.md).
