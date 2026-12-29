# Contributing to Link-Nexo

Thanks for your interest in Link-Nexo, a link-in-bio profile builder
maintained by StarterDev. This guide covers local setup, the branch and
pull-request workflow, and the checks every change needs to pass.

By participating you agree to follow the
[Code of Conduct](CODE_OF_CONDUCT.md). Contributions are accepted under
the project's [MIT License](LICENSE).

## Prerequisites

- Node.js 20 or newer (CI runs Node 20)
- npm (the repo ships a `package-lock.json`; please don't switch package
  managers)
- A Postgres database for running the app end to end — a free
  [Neon](https://neon.tech) database works well. Unit tests need no
  database, network, or environment variables.

## Local setup

```bash
git clone https://github.com/femisowems/link-nexo-app.git
cd link-nexo-app
npm install
cp .env.example .env.local   # then fill in your own values
npm run dev
```

Environment variables are documented in [`.env.example`](.env.example).
Never commit a real `.env.local` or any secret — `.gitignore` covers
`.env*` (with `.env.example` as the only exception), and it should stay
that way.

To create the database tables in your own database:

```bash
npx drizzle-kit push
```

## Branch and pull-request workflow

1. Branch off `main` with a short-lived, descriptive branch name:
   `feature/<slug>`, `fix/<slug>`, or `docs/<slug>`.
2. Keep each branch to one logical change. Small, reviewable pull
   requests land faster than large ones.
3. Open a pull request against `main` and fill in the pull-request
   template: what changed, why, and how you verified it.
4. CI must be green before merge (see checks below). Address review
   comments with follow-up commits on the same branch.
5. Delete your branch after it merges.

Write commit messages in the imperative mood with a short prefix where it
helps, e.g. `fix: hide links outside their schedule window` or
`docs: add contributing guide`.

## Checks

Run all of these before opening a pull request — CI runs the same set:

```bash
npm run lint        # ESLint (Next.js core-web-vitals + TypeScript rules)
npx tsc --noEmit    # TypeScript typecheck
npm run test:run    # Vitest unit tests, single run
npm run build       # production build
```

`npm test` runs Vitest in watch mode while you develop.

## Writing tests

- Tests live next to the code they cover as `*.test.ts` / `*.test.tsx`
  (see `src/lib/utils.test.ts` for the existing style).
- Prefer testing pure logic. If behaviour is buried in a server action or
  a component, extract the pure decision into `src/lib/` first and test
  that, without changing behaviour in the same change.
- Tests must be deterministic: no database, no network, no reliance on
  the current time — pass dates and other inputs in explicitly.
- New behaviour and bug fixes should come with tests that fail without
  the change.

## Code conventions

- TypeScript throughout; keep `strict` happy and avoid `any` where a real
  type exists.
- Match the style of the file you are editing (the codebase uses
  four-space indentation in `src/`).
- Accessibility matters: interactive elements need accessible names,
  visible focus states, and keyboard support. If your change touches UI,
  say in the pull request how you checked this.
- Don't add dependencies for things the standard library or an existing
  dependency already does. If a new dependency is genuinely needed,
  explain why in the pull request.

## Reporting bugs and suggesting features

Use the issue templates under
[Issues](https://github.com/femisowems/link-nexo-app/issues/new/choose).
For security reports, follow [SECURITY.md](SECURITY.md) instead of
opening a public issue. For general help, see [SUPPORT.md](SUPPORT.md).
