# Alessandro Bertoletti — personal website

Bilingual personal portfolio: software development, consulting, AI agents and selected projects.

**Website:** https://alessandrobertoletti.it/

## Run locally

Use mise to install the Node.js version in `.node-version`. No package installation is needed.

```sh
npm run dev
npm run check
npm run build
npm run preview
```

The local server uses http://127.0.0.1:4173. Stop the development server before starting the preview on the same port. The server is for local development; production is served by GitHub Pages.

## Structure

- `index.html`, `en/index.html`: Italian and English content, navigation and metadata.
- `src/style.css`: page layout and responsive styles.
- `src/main.js`, `src/portrait-framing.js`: portrait selection, framing, crossfade and direct high-resolution image rendering.
- `src/playground.js`: optional atmospheres, input, scene state and animation loop.
- `src/bell-tower.js`: the small Forma Urbis bell tower and its five-second construction animation.
- `src/season-icons.js`, `src/season-renderers.js`: shared icons and canvas renderers.
- `src/playground.css`: seasonal appearance, controls and tools.
- `public/portraits/optimized/`: nine high-quality production WebP portraits, encoded at 98% quality.
- `scripts/build.mjs`: creates a clean `dist/` with only production assets.

Original generated images and retouch comparisons are retained in the repository for editing. They are excluded from the production build. The supplied original corporate photograph and CV are not included.

## Publishing

`.github/workflows/pages.yml` checks and builds each push to `main`, then deploys `dist/` to GitHub Pages. It can also be run manually from Actions. Relative asset paths support the repository subdirectory and a future custom domain. The custom domain alessandrobertoletti.it is configured with HTTPS enforced; www redirects to the apex domain.

## Content and interactions

Update both HTML pages when editing copy. The page order is introduction, approach, projects, experience, companies and contact. Contact uses email. Icon links to the public GitHub, X and Instagram profiles sit in the introduction.

Atmospheres start off. Autumn has leaves and a wind tool; winter has snowballs formed automatically anywhere and thrown in the opposite direction by pulling back and releasing. Snowballs can knock down photos, headings, buttons and tags; Put things back restores affected elements, and switching seasons resets the scene; spring has growing flowers, butterflies and bees; summer has sand, a shovel that supports mouse and touch, and a wave that clears grooves. In the projects, a small bell tower rises inside its scaffolding beside the Forma Urbis title, then fades like the GeoPieno route. The project animations replay each time the projects return to view. The tower and route stay hidden with reduced motion or interactions off. Escape exits a tool. Reduced-motion preferences and the footer interaction toggle are respected. Text and navigation remain available without JavaScript.

The professional portrait is always shown. In each season, a circular opening follows the pointer with a soft spring and short decorative trail; it grows on entry and closes on exit. The opening reveals the playful photo underneath; dragging a finger or using arrow keys provides the same limited reveal. Neutral mode always uses the main portrait. Portraits were edited from the supplied reference through ElevenLabs, with a subsequent local under-eye correction that preserves pixels outside feathered masks.

## Sources and credits

- Project descriptions and approved brand assets: the owner's GeoPieno, Keepify and Forma Urbis repositories.
- Company logos: official FrameTECH/Longwave, Logol and Dynabit websites, retrieved 2026-11-16.
- Typography: DM Sans from Google Fonts, with system fallback.
- Interaction references: https://www.bruno-simon.com/, https://whimsy.joshwcomeau.com/ and Apple's Liquid Glass motion guidance. No source code was copied from these portfolios.

Company marks belong to their respective owners. Personal photographs are included as portfolio assets.

## Animation performance

The weather canvas is idle while atmospheres are off, pauses in hidden tabs and renders on demand with reduced motion. Snow shading is rasterized once and reused. Stationary winter accumulation has a separate canvas layer, refreshed for scene changes and fading instead of redrawing every resting flake on every frame. Snowball collision bounds are shared by projectiles within a frame. The initial portrait is present in HTML with high fetch priority, including when JavaScript is unavailable.

## Search visibility

The two portfolio pages use self-canonical HTTPS URLs, reciprocal absolute hreflang links, localized titles/descriptions, social previews and Person/WebSite/ProfilePage JSON-LD. Target topics are Alessandro Bertoletti, full-stack development, independent software consulting and AI agents; wording must remain factual and natural. No keyword stuffing or meta-keywords.

`robots.txt` advertises `sitemap.xml`, which contains only the Italian and English portfolio pages. All `/postiz/*.html` pages carry `noindex, follow` and remain crawlable so search engines can read that directive. They are publicly accessible, not private behind authentication. Preserve this exclusion for new Postiz HTML pages; `npm run check` verifies it along with the portfolio metadata and rejects invalid UTF-8 in JavaScript files. `node scripts/check-seo.mjs dist` checks the built output.

Google Search Console uses a Domain property for alessandrobertoletti.it. Keep its Google verification TXT record in the host.it DNS zone. Submit https://alessandrobertoletti.it/sitemap.xml after verification. Search discovery and ranking are decided by Google and are not guaranteed by this configuration.
