# Inversion Studios

The marketing site for **Inversion Studios**, a real estate photo and video
studio. It shows the work, explains the services and lets a client put together
a quote request.

Services covered on the page:

- Hand color-graded real estate photography
- Aerial drone photography
- Indoor and outdoor FPV flythroughs
- 3D scanning and mapping (dollhouse views)

## Tech

- [React 19](https://react.dev) + TypeScript
- [Vite 8](https://vite.dev) for dev and build
- [Tailwind CSS 4](https://tailwindcss.com) for styling
- [Motion](https://motion.dev) for the small entrance and hover animations
- [lucide-react](https://lucide.dev) for icons

## Documentation

Architecture, form setup, asset notes and deployment details live in
[docs/README.md](docs/README.md).

## Getting started

This project uses [Bun](https://bun.sh).

```bash
bun install
bun run dev
```

The dev server runs at <http://localhost:3000>.

## Scripts

| Command | What it does |
| --- | --- |
| `bun run dev` | Start the dev server on port 3000 |
| `bun run build` | Build the production site into `dist/` |
| `bun run preview` | Preview the production build |
| `bun run lint` | Type-check the project with `tsc` |
| `bun run clean` | Remove the build output |

## Project layout

```
src/
  App.tsx                 page composition and section tracking
  index.css               Tailwind theme and small custom effects
  components/
    Navbar.tsx            sticky top navigation
    HeroTitleSlide.tsx    opening photo and calls to action
    PerspectivesSlide.tsx the four services, with gear illustrations
    ColorGradingSlide.tsx drag-to-compare before/after editor
    CreationsDroneSlides.tsx aerial and FPV video sections
    MappingSlide.tsx      3D scan section with a wireframe backdrop
    OrdersSlides.tsx      how-we-work steps and the quote form
    SampleGalleryModal.tsx filterable sample photo gallery
    Footer.tsx            footer links and contact

public/assets/
  brand/                  logos and the aperture mark
  gear/                   camera and drone cut-outs
  photos/                 hero, harbor and 3D scan stills
  video/                  aerial footage, clips and posters
  gallery/                stills pulled from the footage
  images/                 how-we-work step photos
```

## Quote form

The quote form posts to FormSubmit using its opaque endpoint token. Set
`VITE_FORM_ENDPOINT` to use another endpoint. FormSubmit delivers mail only
after the inbox owner activates the address through the first message it
sends. See [docs/forms.md](docs/forms.md).

## Deploying

Pushes to `main` build the site and publish `dist/` to GitHub Pages through
`.github/workflows/publish-page.yml`.

## Contact

Questions or a quote: <inversionstudios75@gmail.com>
