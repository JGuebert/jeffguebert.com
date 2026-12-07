# jeffguebert.com

Personal landing page for [jeffguebert.com](https://jeffguebert.com)

## Deployment

The site is a static-assets-only [Cloudflare Worker](https://developers.cloudflare.com/workers/static-assets/) (no Worker script, no build step), configured in `wrangler.jsonc`.

- Everything served publicly lives in `public/`. Files outside it (this README, `wrangler.jsonc`) are never deployed.
- Security and caching headers are set in `public/_headers`. Scripts and styles must be external files; the Content Security Policy blocks inline `<script>`, `<style>` and `style=""`.
- [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) deploys to production on every push to `master`. Other branches and pull requests get a preview URL.
- Preview locally with `npx wrangler dev`.

## Wrapped (year in review)

`/wrapped/` is an archive of yearly pages; `/wrapped/<year>/` is one year, styled to match the homepage and résumé. Each year is rendered in the browser from a data file by a shared script, so there's no build step.

```
public/wrapped/
  index.html        archive page
  years.js          archive entries, one per year
  wrapped.js        shared renderer (hero, life updates, trips, collections, lightbox)
  wrapped.css       shared styles; colour tokens are --w-*
  2026/
    index.html      page shell (meta tags, loads the files below)
    data.js         ← the content: edit this to update the page
    theme.css       optional per-year overrides (2026 uses the site accents)
    img/            this year's photos and game covers
```

**Updating a year:** edit `public/wrapped/<year>/data.js`. Field docs are in the comments at the top of each section. Bump `updated:` when you do.

**Sections:** life updates and trips are built in. Everything else (games, books, or anything new like films or concerts) is a *collection*: a list of things you finished, shown by month with optional cover, rating, status and note. To add a new kind, add a list to `data.js` and its key to `sections`; optionally describe it under `collections` (heading, noun, cover shape…). No code changes needed. The settings are documented in the comments in `data.js`.

**Adding photos:** prepare them with the script; it resizes them to WebP, rotates them upright, and strips EXIF/GPS metadata. Then paste the lines it prints into the trip's `photos` array and write alt text.

```bash
scripts/prep-photos.sh 2026 japan ~/Pictures/japan/*.jpg
```

**Starting a new year:** copy `public/wrapped/2026/` to `public/wrapped/2027/`, replace `2026` in its `index.html`, clear out `data.js`, delete the old images, and add an entry to `years.js`.

## Design

Visual design principles for new pages and sections are in [DESIGN.md](DESIGN.md).

## Font

[Plus Jakarta Sans](https://github.com/tokotype/PlusJakartaSans)

## License

Site design and content © Jeff Guebert. Font licensed under the [SIL Open Font License 1.1](https://openfontlicense.org).
