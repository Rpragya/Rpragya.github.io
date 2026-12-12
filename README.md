# Pragya Rai — Software Engineer

A Next.js 16, TypeScript, Tailwind CSS and Framer Motion portfolio redesigned around the supplied reference screenshots. The visual system combines an original moonlit botanical hero, near-black surfaces, self-hosted Satoshi and Instrument Serif, a tactile engineering journal, full-colour project posters and a visual technology map.

## Development

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Production checks:

```sh
npm run typecheck
npm run test:motion
npm run build
npm run verify
```

The site exports to `out/`. Four shareable case studies are available at `/work/gotravel/`, `/work/blurb-books/`, `/work/map/` and `/work/mirana-app/`. Trailing slashes support refresh and direct navigation on static hosts.

## Visual structure and interactions

- A name-first entrance over the tropical night garden. Scrolling, Enter, or the entrance link zooms the large PRAGYA RAI wordmark and PR logo away, revealing the existing landing UI behind them. The name and the interface follow different scroll timelines; the background travels more slowly. Scrolling stays native, with a skip-opening link.
- A fixed bottom dock with icons, visible labels, active-section indication and keyboard focus styles. It stays reachable on desktop and mobile.
- An engineering journal with a stitched dark cover, warm ruled paper, metallic binder rings, clipped workflow notes and résumé-supported metrics. Desktop has three keyboard-operable tabs and Previous/Next controls; mobile shows all chapters as stacked pages. Arrow keys, Home and End navigate desktop tabs. Chapter changes physically turn a two-sided sheet around the spine. Tabs, page corners, Previous/Next, panel arrow keys, and horizontal touch swipes on larger tablets trigger the turn. Rapid turns are guarded until the current sheet settles. Page motion stops for reduced-motion preferences.
- Large project posters beside detailed ownership notes, technical decisions, technology badges and case-study/demo/source links. The default showcase exposes all projects. An optional 3D ring retains manual Pause/Resume, previous/next controls, pointer/focus pause and visibility-aware rotation. Mobile and reduced-motion visitors receive the complete static showcase.
- A scroll-driven elliptical technology constellation and a measured stack map. Connection endpoints are calculated from the real card borders using ResizeObserver, including font-load and responsive reflow changes. Yellow comets and particles travel each curve. Both diagrams become readable grids on mobile; no required information depends on motion.
- A clearly Planned AI library assistant concept, education/certifications, direct contact links and a large closing PRAGYA RAI wordmark.

## Motion system

`components/motion-settings.tsx` controls reduced-motion preferences, an explicit Pause/Resume Ambient Motion button, scroll progress and viewport-triggered heading/content reveals. Pausing stops the foliage, butterflies, cursor companion, particle loops and automatic project ring rotation. Scroll-linked transforms remain user-controlled. Offscreen garden and tech-flow animations pause; no scroll interception or canvas render loop is used.

`components/garden-atmosphere.tsx` adds independently moving tropical leaves, flapping butterflies and a few floating garden motes over the existing background. These are original inline SVG illustrations. The native walnut cursor is `public/cursors/walnut.svg`; `components/woodland-cursor.tsx` adds a small SVG squirrel that follows with a damped spring, faces the travel direction and bounds as the mouse moves. The companion never captures pointer events, stays within the viewport, and is disabled for coarse/touch input, reduced motion, hidden pages and paused ambient motion. Text fields retain their ordinary cursor behavior.

The supplied December 12 video was inspected for the technology-card ellipse and the flowing yellow connections visible near 16–20 seconds. It does not show the book. The book turn is implemented from the requested interaction rather than attributed to the recording.

`lib/motion-geometry.ts` is independently tested for border alignment, translation/scroll invariance, responsive vertical connections, reverse connections, resizing and hidden nodes. Run `npm run test:motion` with Node 22.18+ or Node 24. No test dependency is required. The build workflow also runs these tests and export verification.

Reduced motion presents the name and landing in ordinary document flow, stops ambient animation, uses immediate chapter changes and keeps all content and links available. Mobile keeps the readable stacked notebook and grid-based skill layouts.

## Content and assets

Edit `lib/content.ts` for profile, résumé path, project contributions, technical decisions and engineering chapters. The original full stack résumé remains downloadable as DOCX at `public/Pragya-Rai-Resume.docx`.

The user-supplied UI screenshots are the primary layout reference. The design follows their dark botanical opening, bottom navigation, physical notebook, large project images and technology diagrams. Pragya’s copy, PR mark, muted accents and project assets give it its own identity.

The original hero background is `public/images/moonlit-garden.webp`, generated with the built-in image_gen tool. Its full generation prompt and provenance are recorded in `docs/asset-provenance.json`. It is decorative artwork, never represented as an actual project screenshot.

Blurb Books uses the original 1366 × 2010 homepage screenshot. GoTravel uses the original full-colour 1672 × 941 Tuscany interface design, explicitly labeled as a design. Replace `public/images/gotravel-hd.webp` and update its caption/alt text when an actual approved GoTravel screenshot is supplied. Images retain their original colours and dimensions, using high-quality WebP encodings.

All fonts are self-hosted. Instrument Serif and Caveat licenses are included in `docs/font-licenses/`; Caveat is not preloaded. The generated hero artwork is approximately 90 KB.

Blurb Books is correctly described as a React/JavaScript/Vite frontend with an in-browser mock API. Simulated sign-in and staff roles are disclosed. The AI assistant is a planned concept, not a working feature.

MAP and Mirana App show sanitized architecture and interaction diagrams. No internal endpoints, proprietary game screens, production payloads or customer data are exposed. Metrics come from the supplied résumé. Medi-Connect is retained as additional work without an invented public URL.

## Verification and hosting

`npm run verify` checks homepage section targets, unique IDs, in-page links, all case-study routes, asset references, tab/panel relationships, carousel controls, contact/project links, résumé availability, content disclosures, canonical URLs and sitemap entries.

The GitHub Actions workflow deploys `out/` on pushes to `main` or `master`. Set repository Settings → Pages → Source to GitHub Actions. Vercel can import it as a Next.js project. Update the canonical URL in `app/layout.tsx`, `app/sitemap.ts` and `app/robots.ts` if the site domain changes.

No browser surface was available in the implementation session. Production compilation, TypeScript, export and HTTP integrity checks are automated; desktop/mobile visual and runtime keyboard checks still need an actual browser. No staging, commit or deployment is performed as part of this redesign.
