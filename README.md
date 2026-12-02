# Palmview Academy — CPTR 331 Assignment 5

A six-page responsive school website (fictional school) built with **React 19, Vite 8 and Tailwind CSS 3**.

Pages: `index.html` (Home), `about.html`, `academics.html`, `admissions.html`, `news.html`, `contact.html`.

## Run it
```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
```
`dist/` is the site you upload. It contains only the HTML pages, `robots.txt`, `sitemap.xml`, `_headers` and the folders `/img`, `/js`, `/css`, `/media`.
The source (`src/`, config files) is the preprocessor source required by the brief.

## Frameworks and tools
| Tool | Use |
|---|---|
| React 19 | Components, state (carousel, modal, form, filters) |
| Tailwind CSS 3 (CLI/PostCSS) | Utility-first styling, custom theme in `tailwind.config.js` |
| Vite 8 | Multi-page build, hashed asset names, code splitting |
| Google Fonts | Source Serif 4 (headings), Jost (body) |
| Formspree | Contact form handler (set `FORM_ENDPOINT` in `src/pages/contact.jsx`) |

## Interactive features (JavaScript)
- Testimonial **carousel** with auto-play, pause on hover/focus, reduced-motion support (Home)
- Facility **modal** with focus handling and Escape to close (Academics)
- **Form validation** for name, email, telephone and address, with inline errors (Contact)
- News filter buttons and mobile navigation menu

## Performance
- Images are WebP, below-the-fold images use `loading="lazy"` and `decoding="async"`
- The modal component is lazy-loaded with `React.lazy()` (separate JS chunk, only fetched when opened)
- Module scripts are deferred by default; fonts use `display=swap` with `preconnect`

## CDN configuration (Netlify / Cloudflare Pages)
1. Push this repo to GitHub.
2. Netlify → Add new site → Import from GitHub. Build command `npm run build`, publish directory `dist`.
3. Netlify serves every file from its global edge CDN. Cache rules are in `public/_headers`:
   - `/js/*`, `/css/*`: `public, max-age=31536000, immutable`
   - `/img/*`, `/media/*`: `public, max-age=2592000`
   - HTML: `max-age=0, must-revalidate` so new deploys show immediately
4. **Asset versioning:** Vite adds a content hash to every JS/CSS file (e.g. `js/index-CHqP_tSu.js`). When a file changes, its name changes, so the long cache never serves stale code.

## Performance metrics (fill in from your own tests)
Run Lighthouse (Chrome DevTools → Lighthouse → Mobile) or webpagetest.org on both versions.

| Metric | Without CDN (school host) | With CDN (Netlify) |
|---|---|---|
| Performance score | | |
| First Contentful Paint | | |
| Largest Contentful Paint | | |
| Total Blocking Time | | |
| Repeat-visit load time | | |

Screenshots go in your submission (see the brief).

## Accessibility strategy
- Semantic landmarks: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `address`
- Skip link, `aria-current` on the active page, `aria-expanded` on the menu button
- Carousel uses `aria-roledescription`, live region and labelled controls
- Modal uses `role="dialog"`, `aria-modal`, focus return and Escape key
- Form: labels on every field, `aria-invalid`, `aria-describedby` linked errors, focus moves to first error
- Alt text on every meaningful image, decorative images use `alt=""`, visible focus outlines, WCAG AA colour contrast

## SEO strategy
- Readable URLs (`/about.html`, `/admissions.html`)
- Unique `<title>`, meta description, canonical link and Open Graph tags per page
- `School` structured data (JSON-LD) on every page
- One `h1` per page with ordered headings
- `robots.txt` and `sitemap.xml` (replace `palmview-academy.example.com` with your real domain)
