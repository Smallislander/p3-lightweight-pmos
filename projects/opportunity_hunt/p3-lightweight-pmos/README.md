# P3 Lightweight PMOS (Day 2–3 Scaffold)

Minimal, runnable scaffold for the MVP one-pager + Day 2/3 spec.

## Stack
- Next.js (App Router, fullstack)
- Prisma ORM
- SQLite semantics
  - local/dev: SQLite file
  - production target: Turso/libSQL (serverless SQLite)

## Quick start
```bash
cd projects/opportunity_hunt/p3-lightweight-pmos
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate deploy
npm run dev
```

Open http://localhost:3000

## Day 4+ additions
- Acceptance scenario fixtures: `prisma/fixtures/acceptance-scenarios.ts`
- Seed script: `prisma/seed.ts`
- Smoke tests (Node test runner + tsx): `tests/smoke/api-smoke.test.ts`

### Run seed data
```bash
npm run seed
```

### Run smoke tests
```bash
npm run test:smoke
```

## Included in this scaffold
- Data model + initial SQL migration for:
  - User, Property, Unit, Tenant, Request, RequestEvent, WeeklyDigestSnapshot
  - MetricEvent table for required instrumentation
- API route scaffold (under `/api`) matching MVP endpoints:
  - `POST /api/auth/signup`
  - `POST /api/auth/login`
  - `GET/POST /api/properties`
  - `GET/POST /api/properties/:id/units`
  - `GET/POST /api/units/:id/tenants`
  - `GET/POST /api/requests`
  - `GET/PATCH /api/requests/:id`
  - `GET/POST /api/requests/:id/events`
  - `GET /api/digest/weekly/preview`
  - `POST /api/digest/weekly/generate`
  - `POST /api/events/track`
- UI skeleton routes:
  - `/signup`, `/login`, `/dashboard`, `/requests`, `/requests/:id`, `/units/:id`, `/digest`

## Behavior wired now
- Request create writes `RequestEvent(created)`.
- Request status/priority/owner changes write timeline events.
- Closing request sets `closedAt`.
- Digest preview computes unresolved + overdue + simple aging buckets.
- Metrics tracked in DB:
  - `signup_started`
  - `first_request_created`
  - `first_request_closed`
  - `weekly_digest_opened`
  - plus manual tracking endpoint supports week1/week2 return events.

## Notes
- Auth is intentionally stubbed (email lookup + dev token) for speed.
- Sort logic is basic and should be tightened in Day 4 (true overdue-first ordering).
- This scaffold uses local SQLite for development speed.
- For Vercel production, use an external DB target (recommended: Turso/libSQL), not a local SQLite file.
- This is scaffold-only, not production hardening.
