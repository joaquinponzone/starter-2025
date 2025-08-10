## Starter 2025 — Next.js + Drizzle + Shadcn

A modern Next.js App Router starter featuring React 19, Tailwind CSS v4, Shadcn UI, Radix primitives, Drizzle ORM, and libsql. Includes a minimal email/password auth flow with email verification and password reset via Resend.

### Features

- **Next.js App Router (React Server Components)**: Route groups `(auth)` and `(protected)`, edge-ready middleware for session refresh.
- **Authentication**: Email/password, cookie-based session, email verification, forgot/reset password.
- **Database**: Drizzle ORM with libsql; schema-first with generated migrations.
- **UI**: Tailwind CSS v4, Shadcn components, Radix UI primitives, dark mode via `next-themes`.
- **DX**: TypeScript, ESLint, Prettier, Bun scripts, ready-to-deploy on Vercel.

### Tech Stack

- **Framework**: Next.js 15, React 19
- **Styling**: Tailwind CSS v4, `tailwind-merge`, `clsx`
- **UI**: Shadcn UI, Radix UI, Lucide icons
- **Data**: Drizzle ORM, `@libsql/client` (libsql)
- **Auth/Email**: `jose` (JWT), `resend`
- **Runtime/Tooling**: TypeScript, Bun 1.2+, dotenv

## Quickstart

### 1) Prerequisites

- Bun 1.2+ (or Node.js 20+ with npm)
- libsql database (e.g., Turso, local libsql-compatible endpoint)
- Resend account (for email flows)

### 2) Install

```bash
bun install
# or
npm install
```

### 3) Configure environment

Create `.env.local` at the project root:

```bash
# libsql connection
DATABASE_URL="libsql://<host>"
DATABASE_AUTH_TOKEN="<token>"

# App URL (used in email links)
NEXT_PUBLIC_URL="http://localhost:3000"

# Email provider
RESEND_API_KEY="<your_resend_api_key>"
```

Notes:
- `drizzle.config.ts` loads `.env` and `.env.local` for CLI usage.
- `DATABASE_*` must be present.

### 4) Database

- Generate migrations (from current schema):

```bash
bun run db:generate
```

- Push schema to your database:

```bash
bun run db:push
```

- Seed initial data (creates a test user):

```bash
bun run db:seed
```

Optional local SQLite (advanced/dev only):
- A `src/server/db/migrate.ts` helper exists for local `better-sqlite3` development. It reads migrations from `src/server/db/migrations` and writes to `sqlite.db`:

```bash
bun src/server/db/migrate.ts
```



### 5) Run

```bash
bun run dev
# or
npm run dev
```

Open `http://localhost:3000`.

## Project Structure

- `src/app` — App Router routes and layouts
  - `(auth)/login`, `(auth)/register`, `(auth)/forgot-password`, `(auth)/reset-password`, `(auth)/verify-email`
  - `(protected)/home` — example protected area
- `src/server` — server-only code
  - `auth.ts` — auth actions (register, login, logout, verify, reset) and session helpers
  - `db/` — Drizzle schema, migrations, seed
- `src/components` — UI components (Shadcn/Radix), forms, theme provider/toggle
- `src/lib` — utilities and constants

## Auth Overview

- **Register**: Creates user, generates a short verification token, and sends a verification email via Resend.
- **Login**: Validates credentials and sets an HTTP-only `session` cookie (HS256 JWT) for 30 days.
- **Session refresh**: Middleware extends session if expiring within 7 days.
- **Forgot/Reset**: Issues a short reset token and emails a password reset link.

Important:
- `src/server/auth.ts` uses a simple in-file secret for JWT signing. For production, change `secretKey` to a strong secret or refactor it to read from an environment variable.
- Configure `NEXT_PUBLIC_URL` so email links point to the correct origin.

## Styling & UI

- Tailwind CSS v4 with CSS-first tokens in `globals.css`.
- Shadcn component library preinstalled under `src/components/ui`.
- Dark mode via `next-themes` and `ThemeProvider`/`ThemeToggle`.

## Scripts

- `dev` — start Next.js dev server
- `build` — build production bundle
- `start` — start production server
- `lint` — run ESLint
- `format` — run Prettier
- `db:generate` — generate migrations from schema
- `db:push` — push schema to the configured database
- `db:seed` — seed sample data

Package manager: Bun (`packageManager: bun@1.2.x`). Equivalent npm scripts work as well.

## Deployment (Vercel)

- Set the following env vars in your project:
  - `DATABASE_URL`, `DATABASE_AUTH_TOKEN`
  - `RESEND_API_KEY`
  - `NEXT_PUBLIC_URL` (your site URL)
- Ensure your libsql database is reachable from Vercel.
- Push migrations with `db:push` or run them from CI.

## Troubleshooting

- **DATABASE_URL is not set**: Add it to `.env.local`. The CLI reads both `.env` and `.env.local`.
- **Emails are not sent**: Confirm `RESEND_API_KEY` is valid. For production, set a verified sender/domain in Resend.
- **UNIQUE constraint failed: users.email**: The email is already registered; use another email or reset the password.
- **Cannot connect to libsql**: Verify `DATABASE_URL` and `DATABASE_AUTH_TOKEN`, and that your project has access.

## License

No license provided. Add a `LICENSE` file (e.g., MIT) to define reuse.

## Contributing

Issues and PRs are welcome.
