# Repository Guidelines

## Project Structure & Module Organization
- `src/app`: Next.js App Router (pages, layouts, API routes). Auth handler at `src/app/api/auth/[...all]/route.ts`.
- `src/components` and `src/components/ui`: Reusable UI (shadcn/ui). Use in pages as PascalCase components.
- `src/db`: Drizzle schema (`src/db/schema.ts`). Generated artifacts live in `drizzle/`.
- `src/utils` and `src/lib`: Client/server utilities (e.g., `auth`, `db`, `cn`).
- Infra: `docker-compose.yaml` (Postgres), `.env` (local secrets), `drizzle.config.ts`.

## Build, Test, and Development Commands
- Install: `bun install` (or `npm ci`).
- Database (local): `docker compose up -d db` (exposes Postgres on `5454`).
- Apply schema: `bunx drizzle-kit push` (generates/applies to `drizzle/`).
- Dev server: `bun run dev` (Next.js, Turbopack, http://localhost:3000).
- Lint: `bun run lint` (uses `next/core-web-vitals`).
- Build/Start: `bun run build` → `bun run start`.

## Database & Migrations
- Migrations live in `drizzle/`. Latest: `0000_bright_betty_ross.sql` creates `"user"`, `"session"`, `"account"`, and `"verification"` with FKs and uniques.
- Apply migrations: `bunx drizzle-kit migrate` (uses `.env` `DATABASE_URL`). Alternative: `bunx drizzle-kit push`.
- Verify via psql: `psql "$DATABASE_URL" -c '\dt'` and `psql "$DATABASE_URL" -c '\d+ "user"'` (table name is reserved; keep quotes).
- Timestamps/booleans are app-initialized; add DB defaults in `src/db/schema.ts` if desired and regenerate migrations.

## Coding Style & Naming Conventions
- Language: TypeScript (strict). Framework: Next.js 15 App Router.
- Linting: ESLint with `next/typescript`. Fix warnings before merging.
- Files: kebab-case for files (`auth-client.ts`), PascalCase for React components (`Button`).
- Imports: use `@/*` alias from `tsconfig.json`.
- Database: singular table names; columns snake_case (see `schema.ts`).

## Testing Guidelines
- No test suite configured yet. If adding tests, prefer Vitest/Jest for unit and Playwright for e2e.
- Place tests near sources (`*.test.ts(x)`), or under `src/__tests__/`.
- Add `"test"` script to `package.json` and ensure CI can run it headlessly.

## Commit & Pull Request Guidelines
- Commits: follow Conventional Commits (e.g., `feat(auth): add session middleware`, `docs:`). Keep messages imperative and scoped.
- PRs: describe intent, link issues, list changes, and include screenshots for UI. Note schema changes and required env vars.

## Security & Configuration
- Required env: `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.
- Use `.env.local` for secrets; do not commit credentials. Rotate keys if exposed.
- Middleware protects `/admin`; authentication is provided via Better Auth.
