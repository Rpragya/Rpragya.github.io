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
- Large project posters beside detailed ownership notes, technical decisions, technology badges and case-study/demo/source links. In the default showcase, the outgoing project shrinks as its copy scrolls up and the following poster grows into view. An optional 3D ring retains manual Pause/Resume, previous/next controls, pointer/focus pause and visibility-aware rotation. Mobile and reduced-motion visitors receive the complete static showcase.
- A pinned, scroll-driven technology orbit turns upright, tilts toward a horizontal plane and recedes as the stack map and its heading appear in the same pinned viewport. Connection endpoints are calculated from the real card borders using ResizeObserver, including font-load and responsive reflow changes. Yellow comets and particles travel each curve. The scenes use readable grids on mobile and ordinary document flow when motion is reduced or the viewport is too short; no required information depends on motion.
- A clearly Planned AI library assistant concept, education/certifications, direct contact links and a book-style contact form.

## Motion system

`components/motion-settings.tsx` controls reduced-motion preferences, an explicit Pause/Resume Ambient Motion button, scroll progress and viewport-triggered heading/content reveals. Pausing stops the foliage, cursor companion, particle loops and automatic project ring rotation. The project and skill transitions also settle into static layouts when paused. Offscreen garden and tech-flow animations pause; no scroll interception or canvas render loop is used.

The garden has moving fronds and glowing motes. The name and short intro share a realistic bronze-ball pointer and spring-following squirrel. The rest of the page uses a circuit pointer. Touch devices, reduced-motion visitors and users who pause ambient motion retain their system pointer.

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

## Contact delivery

The contact form prepares an email draft addressed to `pragyarai.work@gmail.com` by default. Visitors send the draft from their mail app. The footer also links directly to email, LinkedIn, GitHub and the résumé.

To receive form submissions by email without relying on a visitor’s mail app:

1. Create a Formspree form and configure email notifications to the portfolio inbox. Complete recipient verification in Formspree.
2. For local testing, put `NEXT_PUBLIC_CONTACT_FORM_ID=<form-id>` in `.env.local` and restart Next.js. Use the ID from the end of the form endpoint URL.
3. For GitHub Pages, create a repository Actions **variable** named `NEXT_PUBLIC_CONTACT_FORM_ID` and run the existing deploy workflow. For Vercel, set the same environment variable and rebuild. The public form ID is embedded at build time.
4. Submit a test message from the deployed site and confirm it reaches the inbox.

The form reports success after Formspree accepts the submission, and offers an email draft if the request fails. [Formspree setup guide](https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax)

## Verification and hosting

`npm run verify` checks homepage section targets, unique IDs, in-page links, all case-study routes, asset references, tab/panel relationships, carousel controls, contact/project links, résumé availability, content disclosures, canonical URLs and sitemap entries.

The GitHub Actions workflow deploys `out/` on pushes to `main` or `master`. Set repository Settings → Pages → Source to GitHub Actions. Vercel can import it as a Next.js project. Update the canonical URL in `app/layout.tsx`, `app/sitemap.ts` and `app/robots.ts` if the site domain changes.

The export checks run in CI. Use a browser to preview the scroll choreography and contact dialog before deploying changes.
