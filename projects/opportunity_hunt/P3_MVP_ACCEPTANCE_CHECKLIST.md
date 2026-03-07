# P3 Lightweight PMOS — MVP Acceptance Checklist (v1)

Use this checklist as the ship gate for P3.
A build is "accepted" only if all **must-pass** items are true.

---

## Current Status Snapshot (2026-03-07, Pre-Build)

This checklist is now pre-filled for current state.
Legend: ✅ done | 🟡 partially done | ⬜ not started

- 1) Core Workflow Completeness: ⬜ not started
- 2) Speed-to-Value: ⬜ not started
- 3) Build-Fit / Maintainability: 🟡 partly planned (architecture intent set, not implemented)
- 4) Founder Burden Constraint: 🟡 process defined, execution evidence pending
- 5) Campaignability Gate: 🟡 narrative direction defined, message pack not drafted
- 6) POC Metrics Instrumentation: ⬜ not started
- 7) Scope Discipline: ✅ defined in planning docs
- 8) Risk Controls: 🟡 failure triggers defined; privacy/IP sanity check pending

Current ship readiness: **No-Go (expected pre-build)**.

Immediate next step: execute Phase A Days 1–3 from `p3_fast_ship_30_day_plan.md`.

---

## 1) Core Workflow Completeness (Must-Pass)

- [ ] User can create a tenant/request record in under 2 minutes.
- [ ] Request can be assigned priority + owner.
- [ ] Request status can move: Open → In Progress → Waiting → Closed.
- [ ] Unit/tenant timeline captures meaningful state changes.
- [ ] Weekly digest shows unresolved + aging + overdue items.

Acceptance evidence:
- [ ] End-to-end demo recorded
- [ ] 3 sample scenarios successfully executed

---

## 2) Speed-to-Value (Must-Pass)

- [ ] Median time-to-first-value (first request closed) <= 20 minutes in test cohort.
- [ ] Onboarding steps are understandable without live assistance.
- [ ] Empty states guide the first meaningful action.

Acceptance evidence:
- [ ] Time-to-first-value log from at least 5 users

---

## 3) Build-Fit / Maintainability (Must-Pass)

- [ ] Architecture remains simple/modular (no unnecessary complexity).
- [ ] No deep external integrations required for core loop.
- [ ] Major code paths are understandable and editable by coding agents.
- [ ] Critical flows have basic automated checks or repeatable manual test script.

Acceptance evidence:
- [ ] Short architecture note
- [ ] Test/verification checklist run output

---

## 4) Founder Burden Constraint (Must-Pass)

- [ ] Omar is not required to debug implementation details to keep progress moving.
- [ ] Open issues are framed as product decisions or scoped engineering tasks.
- [ ] Build status can be reviewed from concise acceptance artifacts.

Acceptance evidence:
- [ ] Blocker log shows no founder-as-debugger dependency

---

## 5) Campaignability Gate (Must-Pass)

- [ ] One-line value proposition is clear and specific.
- [ ] Before/after story can be explained in <= 30 seconds.
- [ ] At least 2 measurable outcomes are visible in-product (or via dashboard):
  - [ ] response time improvement
  - [ ] unresolved backlog reduction
  - [ ] fewer missed handoffs

Acceptance evidence:
- [ ] Draft campaign message pack (headline + 3 bullets)

---

## 6) POC Metrics Instrumentation (Must-Pass)

Tracked events exist and are verifiable:
- [ ] signup_started
- [ ] first_request_created
- [ ] first_request_closed
- [ ] weekly_digest_opened
- [ ] return_session_week1
- [ ] return_session_week2

Metric thresholds (target, not hard-fail on day 1):
- [ ] Activation >= 60%
- [ ] Week-1 retention >= 35%
- [ ] Week-2 retention >= 25%
- [ ] Median core actions/user/week >= 3

Acceptance evidence:
- [ ] Dashboard screenshot/export with first cohort data

---

## 7) Scope Discipline (Must-Pass)

- [ ] Out-of-scope features not shipped in v1 (payments/accounting/deep integrations/full-suite bloat).
- [ ] Any new feature added since plan lock has written justification against decision filter.

Acceptance evidence:
- [ ] Scope diff log

---

## 8) Risk Controls (Must-Pass)

- [ ] Basic privacy/security sanity checks completed for user data handling.
- [ ] No obvious legal/IP cloning concerns in UI copy/branding.
- [ ] Failure triggers are defined (kill/pivot conditions).

Acceptance evidence:
- [ ] Risk check note completed

---

## Ship Decision

### Go if:
- [ ] All must-pass sections complete
- [ ] No P0 blocker open

### Conditional Go if:
- [ ] Exactly one non-core item missing with explicit mitigation + owner + due date

### No-Go if:
- [ ] Any core workflow item missing
- [ ] Instrumentation missing
- [ ] Founder burden constraint violated

---

## Sign-off
- Product lead (Omar): ____________________
- Build lead (Agent): ______________________
- Date: ____________________
