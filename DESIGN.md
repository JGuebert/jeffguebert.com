# Site design principles

How jeffguebert.com looks and how new pages should be built so everything stays consistent. The reference pages are the homepage (`public/index.html`), the résumé (`public/resume/`) and Wrapped (`public/wrapped/`). When in doubt, copy what the résumé does.

## The feel

- **Minimal and calm.** Small, confident type, plenty of space, muted supporting text. The content carries the page, not decoration.
- **Dark first, light equally supported.** Dark is the default; light follows the OS or the toggle. Every colour comes from a token so both modes work for free.
- **Two accents, used sparingly.** Blue marks identity and links (titles, places, active states). Orange marks interaction and highlights (hover, a single "favourite" item, star ratings).
- **Familiar parts.** New pages reuse the existing components (back link, section heading, card, pill) instead of inventing new ones.

### Avoid

- Gradients (on text, borders or backgrounds), glows, blurred colour washes
- Oversized display type (big outlined or decorative numbers, giant years); the biggest text on a page is the small-caps title
- Scroll-triggered or looping animations; motion is limited to short hover transitions
- New fonts, new accent colours, or hard-coded colours outside the token blocks
- Heavy borders or saturated card backgrounds; surfaces are subtle

## Technical constraints

- Static files only, in `public/`. No build step; no framework.
- **The CSP blocks inline `<script>`, `<style>` and `style=""` attributes.** All CSS and JS live in external files. When JS builds markup, set classes, not styles (CSSOM is technically allowed but stay class-based), and insert text with `textContent`.
- `connect-src 'none'`: pages cannot `fetch` data. Data a page needs is loaded as a `.js` file that sets a global (see `public/wrapped/2026/data.js`).
- Images: same-origin only (`img-src 'self' data:`). Strip EXIF/GPS from photos (`scripts/prep-photos.sh`).

## Tokens (`public/style.css`)

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#0f1117` | `#f5f5f7` | Page background |
| `--bg-card` | `#161b27` | `#ffffff` | Cards, pills, toggle |
| `--bg-card-hover` | `#1c2236` | `#ebebf2` | Card hover, empty-image fill |
| `--text` | `#e0e0e6` | `#2a2a3e` | Body copy |
| `--text-heading` | `#f0f0f6` | `#0f0f20` | Titles, item names |
| `--text-muted` | `#888898` | `#5a5a78` | Subtitles, dates, descriptions, section labels |
| `--accent-blue` | `#4a90d9` | same | Secondary titles, links, focus rings |
| `--accent-orange` | `#d4843e` | same | Hover state, highlights, ratings |
| `--border` | white 7% | black 8% | All 1px borders and rules |
| `--border-hover` | blue 42% | blue 50% | Card border on hover |
| `--shadow` / `--shadow-hover` | | | Card shadow at rest / on hover |

Tokens are defined in **four** blocks in `style.css` (dark default, light via media query, manual light, manual dark). A new token must be added to all four.

## Typography

One family: **Plus Jakarta Sans** (self-hosted variable font, weights 200–800). Base size 17px, line-height 1.65.

| Role | Size | Weight | Colour | Notes |
|---|---|---|---|---|
| Page title (`h1`) | `clamp(1.75rem, 5vw, 2.5rem)` | 700 | heading | `font-variant-caps: small-caps`, `letter-spacing: 0.025em`. Homepage name is slightly larger. |
| Subtitle under title | 1rem | 400 | muted | |
| Section heading (`h2`) | 0.825rem | 700 | muted | Uppercase, `letter-spacing: 0.1em`, 1px `--border` rule below, `padding-bottom: 0.375rem` |
| Item title | 1rem | 600 | heading | Job, trip, card title |
| Secondary line | 0.925rem | 500 | blue | Company, place, month |
| Date / meta (right side) | 0.825rem | 600 | muted | `white-space: nowrap`, sits opposite the title on one line |
| Body / description | 0.9rem | 400 | muted | line-height 1.6 |
| Small labels, counts | 0.7–0.8rem | 500–700 | muted | |
| Back link | 0.825rem | 600 | muted → blue on hover | chevron icon + text |

## Layout

- Body content is centred. `main` is 620px wide on the homepage and **900px on content pages** (résumé, Wrapped), with `padding-top: 3rem`.
- Page header: centred column of back link, title, subtitle, then optional pills/contact links.
- Sections stack with ~2.5–3rem between them; content inside a section ~1.25rem below its heading.
- Entries in a list: header row (title left, date right, wraps on narrow screens), then secondary line, then description.
- Grouped entries (several roles at one employer, several games in one month) are indented with `padding-left: 1rem` and a `2px solid var(--border)` left rule.
- Narrow screens (≤480px): header rows stack vertically, grids drop to one column.

## Components

**Back link.** Top of every sub-page, centred above the title. Chevron SVG (`polyline 15 18 9 12 15 6`) + label ("Homepage", "All years"). See `.resume-back`.

**Card.** `background: var(--bg-card)`, `1px solid var(--border)`, `border-radius: 16px`, `box-shadow: var(--shadow)`. Clickable cards on hover: `--bg-card-hover`, `--border-hover`, `--shadow-hover`, `translateY(-3px…-5px)`, icon turns orange. Non-clickable cards don't move on hover. A single highlighted card may use an orange border; never a gradient.

**Pill.** `padding: 0.3rem 0.8rem`, `--bg-card`, `1px solid var(--border)`, `border-radius: 999px`, 0.825rem / 500. Used for tags, activities, and in-page section links (link pills get `--border-hover` and blue text on hover). Small status pills (0.7rem, `padding: 0.05rem 0.5rem`) for labels like "Finished".

**Theme toggle.** Same fixed button (top-right) on every page; markup copied from `index.html`.

**Footer.** `© <span id="year"></span> Jeff Guebert`, filled in by `site.js`.

**Focus.** `outline: 2px solid var(--accent-blue); outline-offset: 2–3px` on every interactive element.

**Motion.** Hover transitions only: 150–200ms `ease` on colour, border, shadow and transform. Nothing animates on load or scroll.

## Building a new page or section

1. Create `public/<section>/index.html`; copy the `<head>` from the résumé and update title, description, canonical and Open Graph tags.
2. Stylesheets: `/style.css` first, then the section's own `/<section>/<section>.css`. Prefix the section's classes (`.resume-…`, `.w-…`) so they don't collide.
3. `<script src="/theme.js">` in `<head>` (prevents a theme flash); theme toggle button first in `<body>`; footer; `<script src="/site.js">` last.
4. Use only the tokens above. If a section needs per-instance styling (like a Wrapped year's `theme.css`), override the section's own tokens, not the site's.
5. Check dark, light and a ~390px-wide phone before shipping; check the browser console for CSP violations.
6. Link it from the homepage as a link card in the appropriate group.
