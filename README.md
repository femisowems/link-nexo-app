# Link-Nexo

**A link-in-bio app in beta — one calm page for all your links.**

Live: https://link-nexo-app.vercel.app

Claim a handle, add your links and socials, style the page, and share one
address everywhere, including with a QR code. Link-Nexo is built by
**StarterDev**.

![Next.js 16](https://img.shields.io/badge/Next.js%2016-black?style=for-the-badge&logo=next.js&logoColor=white)
![React 19](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## What it does today

- **Profiles and handles** — claim a handle and get a public page at
  `/<handle>`; run multiple profiles from one account and switch between them.
- **Links** — add, edit inline, hide or show, duplicate, delete, and
  drag to reorder (dnd-kit), with icons and an optional NEW badge.
- **Link scheduling** — optional start and end times; scheduled links only
  appear on the public page inside their window.
- **Socials** — a reorderable row of social profiles at the top of the page.
- **Themes and appearance** — theme, accent colour, font style, and link
  style settings, plus a full-page "website mode" view of a profile.
- **QR share** — share a profile by link or QR code.
- **Preview as you edit** — the dashboard edits the profile in place, so the
  page takes shape as you work on it.
- **Settings and accessibility** — link behaviour, reduced motion, high
  contrast, and larger text options; account email and password settings.
- **Accounts** — email and password sign-up and log-in (NextAuth v5
  credentials), with email verification and password reset via Resend.

New profiles start with clearly labelled sample links so the editor is not
empty; they are placeholders to edit or delete.

## Roadmap (not built yet)

These are planned directions, **not** features in the beta today:

- Click analytics for links
- Newsletter and lead capture forms
- Email sequences for people who sign up through a profile
- Custom domains for profile addresses
- Embeds and integrations (for example video or social posts on the page)

## Tech stack

- **Next.js 16.1.6** (App Router) with **React 19.2.3** and TypeScript
- **Tailwind CSS 4** with CSS-variable theming (calm slate and violet)
- **Drizzle ORM** on **Neon** serverless Postgres
- **NextAuth v5** (credentials provider, Drizzle adapter)
- **Resend** for verification and password-reset email
- **Framer Motion** for micro-interactions, **dnd-kit** for drag reorder
- **Vitest** for unit tests

## Project structure

```text
src/
├── app/
│   ├── page.tsx          # Landing page
│   ├── [handle]/         # Public profile pages
│   ├── admin/            # Authenticated dashboard, profiles, settings
│   ├── login/ signup/    # Account pages (plus password reset / verify)
│   ├── api/auth/         # NextAuth route handler
│   └── actions.ts        # Server Actions for profile/link/social changes
├── components/
│   ├── links/            # Link list and link card editor
│   ├── profile/          # Profile header, socials, share/QR, switcher
│   ├── settings/         # Settings sections and controls
│   └── layout/           # Page layouts, including website mode
├── data/mock-data.ts     # Labelled sample data for new profiles
├── db/                   # Drizzle schema and Neon connection
├── hooks/                # Settings store
└── types/                # Shared TypeScript types
```

## Getting started

```bash
git clone https://github.com/femisowems/link-nexo-app.git
cd link-nexo-app
npm ci
cp .env.example .env.local
```

Fill in `.env.local` using `.env.example` as the reference for every variable
the app needs (database, auth, and email). Never commit real values.

Then push the schema and run the dev server:

```bash
npx drizzle-kit push
npm run dev
```

Open http://localhost:3000.

### Seed script (local development only)

`scripts/seed.ts` inserts a sample user and profile for local development:

```bash
npx tsx scripts/seed.ts
```

Run it only against a local or throwaway development database. It is not part
of the deployed app, and there is no public seed endpoint.

### Checks

```bash
npx tsc --noEmit
npm run lint
npm run test:run
npm run build
```

## Preview

Sample profile in the dashboard editor (sample data):

![Link-Nexo dashboard preview](public/app-preview.png)

## Author

**Femi Sowemimo** — StarterDev
Portfolio: [ssowemimo.com](https://ssowemimo.com)

## License

MIT — see [LICENSE](LICENSE).
