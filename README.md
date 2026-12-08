# Pragya Rai — Developer portfolio

A Next.js, TypeScript and Tailwind CSS portfolio with Framer Motion. Built around the supplied charcoal/lavender reference: self-hosted Satoshi, a split-name hero, a textured PR card, scroll-driven parallax, pointer-driven 3D tilt, sticky project cards and restrained section reveals.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Verify and build

```sh
npm run typecheck
npm run build
npm run verify
```

The production site is statically exported to `out/`. Preview it with `npx serve out`.

## Content and assets

- Edit profile, résumé path, skills and project links in `lib/content.ts`.
- Main sections and animation behavior are in `components/portfolio.tsx`; visual styling is in `app/globals.css`.
- The original supplied full stack résumé is downloadable at `public/Pragya-Rai-Resume.docx`.
- The PR monogram is used with the user's approval. It can later be replaced with a portrait in the hero.
- GoTravel and Blurb Books link to the verified public GitHub repositories and Vercel deployments.
- Blurb Books uses an actual screenshot from the local project's `output/previews` directory.
- GoTravel currently uses the supplied Tuscany interface design, explicitly labeled “Interface design preview.” Replace `public/images/gotravel.webp` with an actual screenshot when available, and update its alt text and caption in `lib/content.ts`.
- Medi-Connect is described from the résumé. No public project URL was supplied or found; add one when available.
- Satoshi is self-hosted from Fontshare. No external font requests are made at runtime.
- The footer follows the supplied December 4 reference video: an oversized uppercase PRAGYA RAI wordmark, three fine animated waves behind it, spaced social links, and small location/copyright details. Wave motion pauses offscreen and stops for reduced-motion preferences.

## Accessibility and performance

Semantic landmarks, a keyboard skip link, visible focus rings, descriptive image text, native links, responsive layouts, and an announced copy-email result. OS reduced-motion preferences disable transforms, smooth scrolling and sticky stacking. Images are compressed WebP with explicit dimensions, fonts are local WOFF2, animations use transforms/opacity, and the site exports without a server or third-party runtime services.

## Hosting

The GitHub Actions workflow builds and deploys `out/` to GitHub Pages on pushes to `main` or `master`. Set **Settings → Pages → Source → GitHub Actions** in the repository to use it. No push or deployment was performed during implementation.

For Vercel, import the repository as a Next.js project. The `output: "export"` configuration also supports other static hosts. Update the canonical URL in `app/layout.tsx`, `app/sitemap.ts`, and `app/robots.ts` if the portfolio domain changes.

## Verification limits

Browser automation was unavailable in the implementation session. Production compilation, strict TypeScript checks, static export integrity, and HTTP checks were used; desktop/mobile visual review should be completed in a browser before publishing.
