# Old West Gold — Red-Team Round 3 Memo

## Objective
Bias-resistant stress test of top wedges using a skeptic-first lens.

## Method
- Blind-style IDs used during scoring (A/B/C)
- Equal proof burden across all candidates
- Forced disconfirmation evidence
- Dual scoring: Builder vs Skeptic (lower score governs)
- Non-negotiable hard-kill gates applied uniformly

---

## Candidates Under Test (unblinded at end)
- **A**
- **B**
- **C**

(These correspond to prior top 3 from Round 2.)

---

## Hard-Kill Gates (must all pass)
1. Buyer clarity
2. 30–60 day measurable ROI
3. Narrow MVP (no broad platform requirement)
4. Early willingness-to-pay plausibility

---

## Candidate A — Stress Test

### Disconfirming evidence / failure modes
1. “Simple landlord tools” market may be crowded and price-sensitive (risk: weak monetization).
2. Small landlords often tolerate manual workflows if they’re “good enough” (risk: low urgency).
3. Churn risk if product remains too narrow and gets replaced by existing free/cheap tools.

### Pre-mortem (12-month failure story)
- Users liked onboarding but didn’t convert to paid due to low perceived marginal value over spreadsheets/low-cost alternatives.
- Acquisition costs exceeded ARPU in long tail of micro-landlords.

### Gate check
- Buyer clarity: **Pass** (owner-operator)
- 30–60 day ROI: **Pass** (time savings + leakage reduction, though variable)
- Narrow MVP: **Pass**
- WTP plausibility: **Borderline Pass** (biggest risk)

### Dual score
- Builder score: 58
- Skeptic score: 49
- **Governing score: 49**

### Red-team verdict
- **Advance with caution**
- Require early pricing/WTP experiment before deeper build confidence.

---

## Candidate B — Stress Test

### Disconfirming evidence / failure modes
1. Existing property suites already offer tenant request portals (risk: “feature not wedge”).
2. Integration complexity can creep quickly (communications channels + PM workflows + vendor flow).
3. Buyer may prefer incremental process fixes over adding another layer.

### Pre-mortem (12-month failure story)
- Product delivered triage quality but couldn’t embed deeply enough into incumbent PM workflows, causing low retention.

### Gate check
- Buyer clarity: **Pass** (property ops manager / PM)
- 30–60 day ROI: **Pass** (response/closeout cycle)
- Narrow MVP: **Pass (if strict boundary held)**
- WTP plausibility: **Pass**

### Dual score
- Builder score: 57
- Skeptic score: 51
- **Governing score: 51**

### Red-team verdict
- **Advance**
- Needs strict anti-scope-creep constraints to avoid becoming a generic PM add-on.

---

## Candidate C — Stress Test

### Disconfirming evidence / failure modes
1. Dispatch tools are crowded; wedge may look like incremental optimization.
2. Integration burden with FSM/CRM/messaging can exceed “lightweight” thesis.
3. Operations teams may resist extra workflow changes unless pain is acute and visible.

### Pre-mortem (12-month failure story)
- Teams liked exception recommendations but didn’t trust automation enough to change dispatcher behavior; adoption plateaued.

### Gate check
- Buyer clarity: **Pass** (dispatch lead / ops manager)
- 30–60 day ROI: **Pass** (schedule churn, planning time)
- Narrow MVP: **Pass (if overlay-only)**
- WTP plausibility: **Pass**

### Dual score
- Builder score: 56
- Skeptic score: 50
- **Governing score: 50**

### Red-team verdict
- **Advance**
- Must prove behavior change and trust in recommendations early.

---

## Unblinding
- **A = P3 Lightweight PMOS for Small Landlords**
- **B = P1 Tenant Request Triage Layer**
- **C = L1 Dispatch Exception Copilot**

---

## Outcome After Red-Team Pass
Using governing (skeptic) scores:
1. **P1 Tenant Request Triage Layer** — 51
2. **L1 Dispatch Exception Copilot** — 50
3. **P3 Lightweight PMOS** — 49

### Key insight
Your anti-bias instinct was correct: once skepticism is enforced, **P3 no longer clearly leads**.

---

## Recommendation (stone-cold version)
- Do **not** crown a winner yet.
- Run one more equal-burden evidence sprint focused on monetization realism:
  1. **P3:** hardest WTP validation first (price sensitivity stress test)
  2. **P1:** moat test (is this wedge materially different from incumbent portal workflows?)
  3. **L1:** integration + adoption test (can we stay overlay-light and still matter?)

If P3 wins after that, it’s probably real. If not, we saved ourselves from narrative bias.
