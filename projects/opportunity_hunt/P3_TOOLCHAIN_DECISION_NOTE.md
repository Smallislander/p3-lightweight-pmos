# P3 Toolchain Decision Note (Scaffold Phase)

## Decision
Use **Next.js + Prisma + SQLite (local) + Vercel deploy target** for initial P3 build.

## Why this stack for coding-agent speed + low founder debugging
1. **Single codebase fullstack** (UI + API routes) reduces glue code and context switching.
2. **Prisma schema as source of truth** keeps data model + migration flow explicit and agent-friendly.
3. **SQLite for MVP** removes infra setup/ops burden while preserving SQL semantics.
4. **Vercel deployment path** is low-friction for preview + production-like URLs without custom DevOps.
5. **Easy escape hatch**: Prisma allows straightforward migration from SQLite to Postgres when needed.

## Alternatives considered (deferred)
- React + Express + separate ORM: more moving parts, more integration debugging.
- Supabase-first: faster auth/storage in some cases but introduces external-service coupling earlier.
- Rails/Laravel: productive, but less aligned with current JS/TS coding-agent workflow in this workspace.

## Upgrade path trigger
Move to Postgres + managed auth only after POC signal confirms retention/activation targets and multi-user reliability needs increase.
