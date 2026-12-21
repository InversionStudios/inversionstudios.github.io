# Deployment

## Host

The site is a static Vite build deployed to GitHub Pages from
`InversionStudios/inversionstudios.github.io`.

The workflow is `.github/workflows/publish-page.yml`. It runs on a push to
`main` (or by manual dispatch):

Repository Settings -> Pages -> Build and deployment -> Source must be
**GitHub Actions**, not **Deploy from a branch**. With the branch source,
GitHub serves the repository's own `index.html` (which points at
`/src/main.tsx`) instead of the built `dist/`, and the deployed page is blank.

The workflow steps:

1. Checkout the repository.
2. Install Bun.
3. `bun install --frozen-lockfile`.
4. `bun run build`.
5. Configure Pages.
6. Upload `dist/`.
7. Deploy with `actions/deploy-pages`.

## Why the URL shape matters

This is a GitHub Pages user site, served from the domain root
(`https://inversionstudios.github.io/`). That is why assets use absolute
`/assets/...` URLs and Vite needs no special base path.

If the site moves to a project page such as
`https://example.github.io/some-repo/`, update Vite's `base` and every absolute
asset or preload URL. Do not assume the current paths will keep working under a
subpath.

## Environment variables

The only optional build-time variable is:

```bash
VITE_FORM_ENDPOINT=https://formsubmit.co/ajax/<formsubmit-token>
```

It overrides the quote form's fallback endpoint. Vite embeds it at build time.

To use it in GitHub Actions, set it as a repository variable and pass it to the
build step:

```yaml
- name: Build
  run: bun run build
  env:
    VITE_FORM_ENDPOINT: ${{ vars.VITE_FORM_ENDPOINT }}
```

Do not put secrets in a `VITE_` variable: anything prefixed with `VITE_` is
included in the browser bundle.

## Lockfile

`bun.lock` is the source of truth. The workflow uses `--frozen-lockfile`, so a
dependency change without an updated lockfile fails the deploy.

## Release checklist

1. `bun run lint && bun run build`
2. Check the production build at the responsive matrix in
   [testing-and-quality.md](testing-and-quality.md).
3. Confirm the form endpoint and FormSubmit activation state.
4. Commit source, assets, docs and lockfile changes together when they belong
   to one change.
5. Push to `main`.
6. Watch the Pages workflow finish.
7. Open the deployed URL and test the hero, gallery and quote form once.

## Rollback

Pages deploys the latest successful build. To roll back, revert the unwanted
commit on `main` and push; the workflow rebuilds and redeploys the earlier
content. Do not hand-edit `dist/`.
