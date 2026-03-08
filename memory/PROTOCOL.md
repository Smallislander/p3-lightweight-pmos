# Memory Logging Protocol (v1)

Purpose: preserve continuity even if runtime/session context resets.

## 1) What counts as “important”
Log immediately when any of these happen:
- A plan is created/changed (scope, order, deadlines)
- A decision is made (go/no-go, priority, tradeoff)
- A commitment is made ("I will do X")
- A blocker/risk appears
- A user preference is learned (style, tooling, constraints)
- A deliverable is completed

## 2) Logging cadence (regular intervals)
Create a checkpoint entry at whichever comes first:
- every 20 minutes during active work, OR
- every 8 meaningful messages, OR
- at each milestone completion

## 3) Where to log
- Working log: `memory/YYYY-MM-DD.md` (timestamped bullets)
- Long-term distilled memory: `MEMORY.md` (only durable facts/preferences/decisions)

## 4) Entry format (daily file)
Use this template:

`[HH:MM ET] [tag] summary`

Tags:
- `PLAN`
- `DECISION`
- `COMMITMENT`
- `BLOCKER`
- `PREFERENCE`
- `DONE`
- `NEXT`

Example:
- `[12:16 ET] [PLAN] Overnight sequence agreed: P3 hardening → ACPX reliability → Daily Brief QA → handoff packet.`

## 5) End-of-session / end-of-day wrap
Before stopping:
1. Add `STATUS`, `NEXT STEPS`, and `OPEN QUESTIONS` in today’s file
2. Promote durable items into `MEMORY.md`
3. Confirm last checkpoint time

## 6) Recovery rule after reset
On first user message after a reset:
1. Read latest daily memory file
2. Restate current plan in one short block
3. Ask only for missing specifics
