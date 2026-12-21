# FasterWhale

The personal site of **NAm** — [fasterwhale.com](https://fasterwhale.com). AOSP builds, Telegram tooling,
open-source projects and ads management, with code shipped from the night shift.

Built on [Midnight Lite](https://github.com/vilqor/midnight-lite), a free dark landing-page template (MIT):
Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui · Fraunces and Geist.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Commands

- `npm run dev` — dev server on http://localhost:3000
- `npm run build` — the static site in `out/`
- `npm run preview` — serve the built `out/`
- `npm run lint` — ESLint (fails on words typed into components; all copy lives in `src/content/site.ts`)
- `npm run typecheck` — types only
- `npm run check` — lint, types and build; must pass before pushing

## Make it yours

Every word, link and number on the page lives in one file: [`src/content/site.ts`](src/content/site.ts).
Colours and type are tokens at the top of `src/app/globals.css` (`--brand` is the champagne accent).
`AGENTS.md` and `DESIGN.md` explain the architecture and the design rules for AI editors.

## Deploy

The site deploys to **GitHub Pages** at the custom domain **fasterwhale.com** via
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): on every push to `main` it lints, typechecks,
builds the static export and publishes `out/`. The custom domain is set by [`public/CNAME`](public/CNAME).

To deploy manually elsewhere, run `npm run build` and upload `out/` to any static host. Set
`NEXT_PUBLIC_SITE_URL` (see `.env.example`) so the canonical link, sitemap and social image point at the right
address.

## License

MIT, see [LICENSE](LICENSE). Based on Midnight Lite by Vilqor; fonts under the SIL Open Font License 1.1 and
shadcn/ui components under MIT, see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
