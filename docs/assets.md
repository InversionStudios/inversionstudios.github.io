# Assets

## Serving model

Everything under `public/assets/` is copied to `dist/assets/` unchanged. Code
references it with absolute URLs such as `/assets/photos/harbor-dusk.webp`.

This works because the site is deployed at the root of the GitHub Pages user
site `inversionstudios.github.io`. If it were ever moved to a project subpath,
the absolute `/assets/...` URLs and the hero preloads would need a Vite base
path.

Do not import files from `public/`; imports belong in `src/` and are hashed by
Vite. Do not edit `dist/`.

## Folder map

```text
public/assets/
  brand/   logos and the aperture favicon
  gallery/ gallery stills used by the modal and closing section
  gear/    camera and drone cut-outs
  images/  how-we-work step photos
  moments/ the photo-chapters moment loader, library and styles
  photos/  hero, harbor, coastal and city aerial photos, portrait crops and the 3D scan
  video/   aerial footage, FPV clips and posters
```

## Hero art direction

`HeroTitleSlide.tsx` uses a `<picture>` element:

- Below 1024px: portrait crop, `sunset-breakwater-portrait-480.webp` and
  `sunset-breakwater-portrait-900.webp`.
- 1024px and up: landscape crop, `sunset-breakwater-800.webp`,
  `sunset-breakwater-1600.webp` and `sunset-breakwater.webp` (2400px).

`index.html` preloads the matching source set under the same media conditions.
Keep the preload, `srcset` and `sizes` in sync. A single wide image in the
portrait frame causes heavy mobile upscaling.

The hero picture starts 72px below the top so the fixed navigation never covers
it. Its mask is defined by `.hero-photo` in `src/index.css`; the mobile mask is
vertical, the desktop mask fades the photo in from the left.

## Video constraints

| File | Size | Use |
| --- | --- | --- |
| `night-street-aerial.mp4` | 1440x900, 32.6s | Aerial clip in the combined showcase |
| `night-street-aerial-poster.jpg` | 1440x900 | Reduced-motion/error fallback |
| `night-avenue-clip.mp4` | 960x540, 14s | FPV clip |
| `city-ascent-clip.mp4` | 960x540, 14s | FPV clip |

The aerial video was cropped from a portrait source to the 1440x900 frame that
the page displays. Do not replace it with a source narrower than its rendered
frame. The FPV card spans the container at desktop; its 960px clips are already
near the useful limit there, so do not enlarge that frame without higher-
resolution sources.

Videos are muted and inline. The combined showcase has one active clip at a
time, clip indicators and an explicit pause/play control. Reduced-motion users
get posters instead.

## Optimizing a raster image

Use the tools already used for this repo (`magick`, `cwebp`, `ffmpeg`, `sips`).

```bash
# WebP hero variant at 800px wide
cwebp -quiet -resize 800 0 -q 82 source.webp -o source-800.webp

# JPEG gallery variant at 800px
magick source.jpg -resize '800x800>' -quality 82 source-800.jpg

# Portrait hero crop from the 2400x1801 landscape source
magick sunset-breakwater.webp -crop 900x1801+960+0 +repage portrait.png
cwebp -quiet -q 85 portrait.png -o sunset-breakwater-portrait-900.webp
```

Keep the original when the page still needs a large candidate. Add a `srcset`
and `sizes` for any photograph that is displayed much smaller than its source,
especially in a phone frame.

## Adding a new asset

1. Put it under the matching `public/assets/` folder.
2. Reference it as `/assets/...`.
3. Give large photos responsive candidates.
4. Add width and height attributes where the intrinsic ratio is known.
5. Check the page at 1440, 1024, 820, 768 and 390 for empty frames or upscaling.
6. Rebuild and inspect the network log for 404s.
