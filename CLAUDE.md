# jeffguebert.com

Static personal site on a Cloudflare Worker; everything served lives in `public/`. See `README.md` for deployment and the Wrapped workflow.

## Design consistency

Before adding or restyling any page or section, read **`DESIGN.md`** and follow it. In short:

- Match the homepage and résumé: small-caps title, uppercase muted section headings with a rule, homepage-style cards, résumé-style pills.
- Colours only from the tokens in `public/style.css`; blue for identity/links, orange for hover/highlights. No gradients, glows, oversized display type, or scroll animations.
- The CSP forbids inline scripts, inline styles and `style=""`; keep CSS/JS in external files and build DOM with classes and `textContent`.
- Verify dark mode, light mode and phone width before finishing.
