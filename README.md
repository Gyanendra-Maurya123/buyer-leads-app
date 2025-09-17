# Buyer Lead Intake — Minimal Scaffold

This is a minimal scaffold for the **Buyer Lead Intake** app requested.

## What’s included
- Next.js (App Router) + TypeScript
- Prisma + SQLite with an initial migration file
- Zod validation (shared client + server)
- Simple demo auth (session via cookie; demo user login)
- Pages: Create lead, List (SSR), View/Edit, CSV import/export endpoints (server-side)
- Owner enforcement on edit/delete
- One unit test (Vitest) for the budget validator
- Simple in-memory rate-limit for create/update in API routes
- README with setup instructions

## Setup (local)
1. Install dependencies:
```bash
cd buyer-leads-app
npm install
```

2. Generate Prisma client:
```bash
npx prisma generate
```

3. Run migrations (this will create SQLite `dev.db`):
```bash
npx prisma migrate deploy
# or for interactive:
# npx prisma migrate dev --name init
```

4. Run dev server:
```bash
npm run dev
```

Open http://localhost:3000

## Notes / Design
- Validation: `src/lib/validators.ts` holds Zod schemas used on both client and server.
- SSR vs client: `/app/buyers/page.tsx` uses server-side fetching with pagination (pageSize=10).
- Ownership: API routes check `ownerId` matches demo `user.id`.
- CSV import: endpoint at `POST /api/buyers/import` accepts CSV text; validates rows, returns per-row errors, inserts valid rows transactionally.
- Concurrency: edit includes `updatedAt` check.

## What’s incomplete / skipped
- Polished UI — this is scaffolded with minimal forms.
- Magic-link auth — replaced with a demo login for simplicity.
- Production-ready migrations automation — Prisma schema and initial SQL included; you should run `prisma migrate`.
- Tests: only one unit test included (budget validator).

## Running tests
```bash
npm run test
```

