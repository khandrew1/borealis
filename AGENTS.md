# Repository Guidelines

## Project Structure & Module Organization
- `src/app`: Next.js App Router (pages, layouts, API routes). Auth handler at `src/app/api/auth/[...all]/route.ts`.
- `src/components`, `src/components/ui`: Reusable UI (shadcn/ui). Consume as PascalCase components.
- `src/db`: Drizzle schema in `src/db/schema.ts`; generated artifacts in `drizzle/`.
- `src/utils`, `src/lib`: Client/server helpers (e.g., `auth`, `db`, `cn`).
- Infra: `docker-compose.yaml` (Postgres), `drizzle.config.ts`, `.env*` for local secrets.
- Tests: co-locate as `*.test.ts(x)` or under `src/__tests__/`.

## Build, Test, and Development Commands
- Install deps: `bun install` (or `npm ci`).
- Start DB: `docker compose up -d db` (Postgres on `5454`).
- Apply schema: `bunx drizzle-kit push` (or `bunx drizzle-kit migrate`).
- Dev server: `bun run dev` (Turbopack, http://localhost:3000).
- Lint: `bun run lint` (extends `next/core-web-vitals`).
- Build/Start: `bun run build` → `bun run start`.
- Verify DB: `psql "$DATABASE_URL" -c '\dt'` (quote table names when needed).

## Coding Style & Naming Conventions
- Language: TypeScript (strict); Next.js App Router.
- Files: kebab-case (e.g., `auth-client.ts`); React components in PascalCase.
- Imports: prefer `@/*` alias from `tsconfig.json`.
- Database: singular table names; columns `snake_case` in `schema.ts`.
- Linting: ESLint with `next/typescript`; resolve warnings before merging.

## Testing Guidelines
- Frameworks: prefer Vitest/Jest (unit) and Playwright (e2e).
- Location: near sources or `src/__tests__/`; name `*.test.ts(x)`.
- Run: add `"test"` to `package.json`, then `bun run test`.
- Coverage: no hard requirement; aim for meaningful coverage on changes.
- CI: ensure tests run headlessly and deterministically.

## Commit & Pull Request Guidelines
- Commits: Conventional Commits (e.g., `feat(auth): add session middleware`, `docs:`).
- PRs: include intent, linked issues, concise change list; add screenshots for UI.
- Note schema or env changes; include migration steps and required env vars.

## Security & Configuration
- Required env: `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.
- Store secrets in `.env.local`; never commit credentials; rotate keys if exposed.
- Auth via Better Auth; middleware protects `/admin`.
