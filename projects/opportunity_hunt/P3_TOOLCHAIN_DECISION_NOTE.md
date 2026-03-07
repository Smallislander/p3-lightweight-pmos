# P3 Toolchain Decision Note (Revised)

## Decision
Use **Next.js + Prisma + SQLite semantics + Vercel**, with this split:

- **Local/dev:** SQLite file (`file:./dev.db`) for maximum speed
- **Production on Vercel:** **Serverless SQLite (Turso/libSQL)**

This preserves build speed while fixing the Vercel + local SQLite durability issue.

---

## Why this stack for coding-agent speed + low founder debugging
1. **Single codebase fullstack** (UI + API routes) reduces glue code and context switching.
2. **Prisma schema as source of truth** keeps model + migration flow explicit and agent-friendly.
3. **SQLite-compatible mental model** keeps SQL simple while enabling low-friction local development.
4. **Vercel deploy path** stays fast for previews and iteration.
5. **Managed serverless DB for prod** removes the fatal persistence/concurrency issue of local files in serverless functions.

---

## The corrected deployment model

### What does not work
- Local SQLite file as production DB on Vercel serverless functions.

### What does work
- Vercel serverless routes connecting to managed external DB:
  - **Preferred now:** Turso/libSQL (SQLite-like workflow)
  - **Upgrade path:** Managed Postgres if/when product complexity demands it

---

## Alternatives considered

### A) Vercel + Turso/libSQL (chosen now)
- Pros: keeps SQLite-style speed, low ops burden, easy for coding agents
- Cons: one external dependency introduced earlier

### B) Vercel + Managed Postgres (defer unless needed)
- Pros: strongest long-term scalability and ecosystem support
- Cons: more schema/ops overhead than needed for current POC

### C) Self-host Next.js + local SQLite
- Pros: technically possible with persistent disk under your own host
- Cons: higher DevOps burden, conflicts with low-ops goal

---

## Upgrade triggers
Re-evaluate DB choice if any occur:
- sustained multi-user concurrency issues,
- analytical/reporting workload increases,
- integration complexity expands,
- retention signal justifies architecture hardening.

---

## Practical next step
Keep current scaffold intact for dev speed, then add env-driven DB target modes:
- local: `DATABASE_URL=file:./dev.db`
- prod: `DATABASE_URL=libsql://...` (Turso)
