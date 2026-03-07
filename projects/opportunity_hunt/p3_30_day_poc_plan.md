# P3 Lightweight PMOS — 30-Day POC Plan

## Objective (30 days)
Prove that small landlords will adopt and repeatedly use a narrow operations cockpit solving day-to-day management friction.

## Success Definition
By Day 30, we want evidence for all 3:
1. **Activation:** users get value on first session
2. **Retention:** users come back weekly
3. **Growth signal:** users invite/refer others or request expansion

Monetization is tracked as a weak signal only (not primary objective).

---

## MVP Boundary (strict)

### Core workflow only
**“Request-to-resolution clarity”** for small portfolios.

### In-scope (v0)
1. Central inbox for tenant requests (manual entry + simple import)
2. Priority tagging + SLA timer (simple rules)
3. Work item status board (Open / In Progress / Waiting / Closed)
4. Communication timeline log per unit/tenant
5. Weekly digest: unresolved items + aging + overdue alerts

### Out-of-scope (v0)
- Full accounting
- Full rent collection/payment processing
- Deep vendor marketplace
- Complex integrations
- Advanced AI automation beyond light triage suggestions

---

## ICP (initial)
- Self-managing landlords or very small PM operators
- Portfolio size: ~5–50 units
- Currently using spreadsheets + mixed lightweight tools
- Pain statement: “I can manage, but things slip and tracking is messy.”

---

## Metrics Dashboard (POC-first)

### Primary
1. **Activation rate** = % users completing first workflow within 24h
   - Target: **>= 60%**
2. **Week-1 retention** = % active users returning in days 7–10
   - Target: **>= 35%**
3. **Week-2 retention** = % active users returning in days 14–17
   - Target: **>= 25%**
4. **Core action frequency** = median request updates per active user/week
   - Target: **>= 3**

### Secondary
5. **Referral intent** = % users who invite/refer or ask to add teammates
   - Target: **>= 15%**
6. **Time-to-first-value** = median minutes from signup to first “resolved” workflow item
   - Target: **<= 20 min**

### Weak monetization signal
7. **WTP pulse** (single question): “Would you pay $X/month if this saved you 2–4 hours/week?”
   - Target: directional only (>= 30% “yes/maybe”)

---

## 30-Day Execution Timeline

## Days 1–3: Build Lock + Instrumentation
- Freeze v0 scope (no feature drift)
- Define event tracking for activation/retention metrics
- Prepare demo data templates + onboarding checklist

Deliverable:
- v0 product spec (one page)
- event schema + dashboard skeleton

---

## Days 4–7: MVP Assembly + Internal Test
- Build core inbox/status/timeline/weekly digest flows
- Run 5 internal “synthetic landlord” scenarios
- Patch top friction points only

Deliverable:
- clickable/live MVP with stable core loop
- known-issues list (strictly prioritized)

---

## Days 8–12: Alpha Cohort (5–8 users)
- Recruit from landlord/operator communities + warm network
- Conduct guided onboarding
- Capture qualitative friction and exact language used

Gate:
- If activation <40%, pause outreach and fix onboarding UX immediately

Deliverable:
- alpha feedback log
- activation trendline

---

## Days 13–20: Beta Cohort Expansion (10–20 total users)
- Expand to broader but still ICP-aligned users
- Shift to self-serve onboarding where possible
- Start weekly digest loop and track repeat usage

Gate:
- If week-1 retention <25%, investigate core-loop weakness before adding users

Deliverable:
- retention cohort report (W1)
- top 3 retained vs churned user reasons

---

## Days 21–26: Optimization Sprint
- Improve only activation + retention blockers
- Add one small “delight” enhancement if and only if core metrics are stable
- Run referral prompt experiment

Deliverable:
- before/after metric deltas
- referral signal snapshot

---

## Days 27–30: Decision Review
- Compile POC evidence packet
- Assess against targets
- Decide: continue / pivot / kill

Deliverable:
- decision memo with hard recommendation

---

## User Acquisition Plan (first 20 users)

### Channel mix
1. Landlord/PM subreddits (careful, value-first outreach)
2. Facebook landlord groups (if accessible)
3. Small PM communities/forums
4. Direct outreach via known operators and referrals

### Recruitment message angle
- “Not a full PM suite. A simple operations cockpit for small portfolios where things slip.”
- Offer: free early-access + direct feature influence + fast support.

---

## Risk Register + Mitigations
1. **Risk:** Users perceive as “just another tool”  
   **Mitigation:** onboarding forces first value in <20 min.
2. **Risk:** Scope creep into full PMS  
   **Mitigation:** strict v0 boundary and feature freeze windows.
3. **Risk:** Low retention despite activation  
   **Mitigation:** weekly digest loop + unresolved-item triggers.
4. **Risk:** Channel acquisition too slow  
   **Mitigation:** parallel warm-intro asks + community outreach.

---

## Hard Stop Conditions (Kill / Pivot)
Trigger kill/pivot review if any occur by Day 30:
- Activation <40% after two onboarding iterations
- Week-2 retention <15%
- Median core action frequency <2/week
- No organic referral/user expansion signal at all

---

## End-of-Month Decision Framework
- **Continue:** if activation + retention targets mostly met and users request expansion.
- **Pivot:** if activation is good but retention weak (workflow selection issue).
- **Kill:** if both activation and retention are persistently weak despite iteration.
