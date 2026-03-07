# P3 Lightweight PMOS — Fast-Ship Plan (10-Day Build + 20-Day Reassessment)

## Strategy
Ship a deployable v1 quickly, then evaluate with real usage data.

- **Phase A (Days 1–10):** Build + launch
- **Phase B (Days 11–30):** Observe, iterate, reassess

Guiding principle: **speed with instrumentation**.

---

## Phase A — 10-Day Build + Launch

## Day 1: Scope Lock (No Drift)
Define the non-negotiable v1 core loop:
1. capture tenant request,
2. assign priority/owner,
3. track status,
4. close item,
5. weekly unresolved digest.

### v1 In-Scope
- Request inbox (manual + simple import)
- Status board (Open/In Progress/Waiting/Closed)
- Unit/tenant timeline
- SLA timer + overdue flag
- Weekly digest

### v1 Out-of-Scope
- Payments/accounting
- Deep integrations
- Advanced automation
- “Full PM suite” features

Deliverable: one-page product spec + acceptance checklist.

---

## Days 2–4: Build Core Workflow
- Implement core entities (property/unit/tenant/request)
- Build request lifecycle screens
- Add timeline and owner assignment
- Implement lightweight SLA logic

Deliverable: functional end-to-end internal demo.

---

## Day 5: Instrumentation + Quality Gate
Instrument events:
- signup_started
- first_request_created
- first_request_closed
- weekly_digest_opened
- return_session_week1/week2

Define baseline dashboards for:
- activation
- retention
- core action frequency

Deliverable: telemetry + dashboard live.

---

## Days 6–7: UX Polish for First Value
- Optimize onboarding to first value (<20 min target)
- Add empty-state guidance + quick-start examples
- Reduce clicks in request-to-close path

Deliverable: onboarding pass + friction checklist resolved.

---

## Day 8: Soft Launch (5–8 users)
- Invite alpha users from ICP
- Guided onboarding calls/messages
- Collect friction logs (structured)

Gate:
- If activation <40%, pause and patch onboarding immediately.

---

## Day 9: Stabilization Sprint
- Fix highest-friction blockers only
- Patch top bug classes
- No new feature additions unless blocking core loop

Deliverable: release candidate.

---

## Day 10: Public Beta Launch
- Open to first 15–25 users
- Publish landing + concise value proposition
- Start support loop + feedback queue

Deliverable: v1 live in the wild.

---

## Phase B — 20-Day Reassessment Loop

## Days 11–15: Activation Optimization
- Analyze onboarding drop-off
- Run 1–2 onboarding experiments (copy + flow)
- Track first-value timing and completion

---

## Days 16–22: Retention Focus
- Weekly digest optimization
- Add one retention-oriented nudge (e.g., unresolved summary reminders)
- Interview active vs churned users

---

## Days 23–27: Growth Signal Probe
- Ask for referrals from active users
- Test “invite co-manager/assistant” flow
- Track organic sharing mentions

---

## Days 28–30: Decision Review
- Consolidate metrics + qualitative evidence
- Decide continue / pivot / kill
- Define next 30-day roadmap only after decision

---

## Metrics (unchanged priorities)

### Primary
1. Activation >= 60%
2. Week-1 retention >= 35%
3. Week-2 retention >= 25%
4. Median core actions/user/week >= 3

### Secondary
5. Referral or invite signal >= 15%
6. Time-to-first-value <= 20 min

### Weak monetization pulse
7. “Would you pay for this if it saved 2–4 hours/week?” (directional only)

---

## Competitor-Informed, Differentiated Build Rules
Use competitors for speed on layout patterns only:
- Borrow IA conventions (navigation, queue, status views)
- Borrow familiar UX primitives (filters, list-detail, timeline)

Do not copy:
- brand language,
- unique UI signatures,
- proprietary text/flows,
- positioning narratives.

Differentiate on:
- sharper small-landlord workflow fit,
- lower setup friction,
- faster weekly operational clarity.

---

## Hard Failure Triggers (even in fast mode)
- Activation <40% after 2 iterations
- Week-2 retention <15%
- Core action frequency <2/week
- Zero referral/invite signal after active cohort growth

If triggered, stop feature build and run root-cause reassessment.

---

## Execution Cadence
- Daily 20-minute checkpoint (scope, blockers, metric trend)
- Every 3 days: red-team mini-review to prevent self-hype
- Weekly: explicit go/no-go update
