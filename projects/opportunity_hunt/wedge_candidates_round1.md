# Old West Gold — Wedge Candidates Round 1 (Pre-Score + Hard-Kill Pass)

## Inputs
- `signal_sweep_2026-03-07.md`
- `reverse_hypothesis_map_round1.md`
- `old_west_gold_scorecard.md` (directional scoring)

Scoring below is **preliminary** (confidence M/L), designed for pruning.

---

## Sector A — Logistics / Field Service / Dispatch

## L1) Dispatch Exception Copilot (Overlay)
**Working promise:** Reduce dispatcher fire-drills by triaging schedule exceptions and proposing best-next actions across existing FSM + comms stack.

- Buyer: Ops manager / dispatch lead (SMB-mid market service org)
- Core pain: exception overload + cross-tool context switching
- MVP boundary: exception inbox + prioritization + recommended actions + handoff notes
- ROI metric: reschedule rate, dispatch planning time/day, SLA misses
- Integration: light-moderate (calendar + work order + messaging)
- Pre-score: **53/70** (M)
- Hard-kill check: pass
- Verdict: **Pursue**

## L2) Preventive-Maintenance Due-Date Orchestrator
**Working promise:** Keep PM obligations from slipping through recurring schedule cracks.

- Buyer: service manager / dispatcher
- Core pain: recurring jobs and due-date drift
- MVP boundary: PM due queue + auto-priority + customer confirmation sequencing
- ROI metric: PM completion on-time %, missed PM count
- Integration: moderate
- Pre-score: **49/70** (M)
- Hard-kill check: pass, but incumbent-overlap risk
- Verdict: **Monitor / narrow**

## L3) Multi-Tool Dispatch Unifier for SMBs
**Working promise:** One lightweight “dispatch surface” over fragmented CRM/FSM/accounting stack.

- Buyer: owner-operator / dispatch lead
- Core pain: 5–6 tools for basic flow
- MVP boundary: unified queue + status synchronization + field update capture
- ROI metric: admin hours/week, scheduling latency
- Integration: moderate-heavy (risk)
- Pre-score: **45/70** (M-L)
- Hard-kill check: warning on integration burden
- Verdict: **Narrow aggressively**

## L4) No-Show and Last-Minute Reschedule Risk Engine
**Working promise:** Predict and reduce no-shows/cancellations for field appointments.

- Buyer: service ops lead
- Core pain: schedule volatility and wasted technician time
- MVP boundary: risk score + proactive reminder/confirmation workflow
- ROI metric: no-show %, same-day cancellation %, technician idle time
- Integration: light
- Pre-score: **51/70** (M)
- Hard-kill check: pass
- Verdict: **Pursue**

---

## Sector B — Property Management / Real Estate Ops

## P1) Tenant Request Triage Layer (Omnichannel-to-Workorder)
**Working promise:** Normalize inbound tenant requests from SMS/email/portal into prioritized work orders with clear SLAs.

- Buyer: property operations manager
- Core pain: communication fragmentation + triage lag
- MVP boundary: ingestion + categorization + SLA priority + owner assignment
- ROI metric: time-to-first-response, time-to-resolution
- Integration: light-moderate
- Pre-score: **54/70** (M)
- Hard-kill check: pass
- Verdict: **Pursue**

## P2) Vendor Coordination + Closeout Tracker
**Working promise:** Reduce maintenance loop leakage between tenant, PM, vendor, and accounting.

- Buyer: maintenance coordinator / PM
- Core pain: handoff failures, weak closeout visibility
- MVP boundary: vendor SLA tracking + status checkpoints + closure audit trail
- ROI metric: backlog aging, repeat tickets, reopen rate
- Integration: moderate
- Pre-score: **50/70** (M)
- Hard-kill check: pass
- Verdict: **Pursue (cautious)**

## P3) Lightweight PMOS for Small Landlords (Not Full PMS)
**Working promise:** A narrow operations cockpit for small landlords who reject heavy suites.

- Buyer: owner-operator (small portfolio)
- Core pain: overkill platforms + partial adoption
- MVP boundary: request log + communication timeline + basic repair/rent leakage alerts
- ROI metric: admin hours/week, unresolved requests, leakage events
- Integration: light
- Pre-score: **52/70** (M)
- Hard-kill check: pass
- Verdict: **Pursue**

## P4) Leasing-to-Maintenance Handoff Integrity Checker
**Working promise:** Catch dropped commitments between leasing promises and maintenance execution.

- Buyer: PM operations lead
- Core pain: poor cross-team continuity
- MVP boundary: commitment extraction + handoff checklist + unresolved flagging
- ROI metric: post-move-in issue rate, complaint recurrence
- Integration: moderate-heavy
- Pre-score: **43/70** (L-M)
- Hard-kill check: warning (buyer clarity/integration complexity)
- Verdict: **Deprioritize (for now)**

---

## Round-1 Kill Log

### Killed / deprioritized now
1. **P4 Leasing-to-Maintenance Handoff Integrity Checker**
   - Why: buyer ownership less clear, integration complexity too high for first move.

### Soft-kill / narrowed
2. **L3 Multi-Tool Dispatch Unifier**
   - Why: promising pain, but broad integration surface risks violating narrow-MVP rule.
   - Keep only if reframed as “exception-overlay first” (closer to L1).

---

## Recommended Shortlist for Round-2 Deepening
Primary (4):
1. L1 Dispatch Exception Copilot
2. L4 No-Show/Reschedule Risk Engine
3. P1 Tenant Request Triage Layer
4. P3 Lightweight PMOS for Small Landlords

Secondary (2):
5. P2 Vendor Coordination Closeout Tracker
6. L2 PM Due-Date Orchestrator

---

## Next Actions (Round 2)
1. For the top 4 candidates, collect stronger bottom-up proof from:
   - review complaints (G2/Capterra/app reviews),
   - job postings (implicit workflow pain),
   - operator forum threads.
2. Tighten one concrete 30–60 day ROI model per candidate.
3. Re-score and apply hard-kill pass again before any deep spend.
