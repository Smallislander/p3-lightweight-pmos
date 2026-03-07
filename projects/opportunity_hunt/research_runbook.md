# Old West Gold — Research Runbook (Pre-Data-Collection to Shortlist)

## Purpose
Operational flow for moving from sector framing to ranked wedge shortlist with disciplined evidence quality and quick-kill filtering.

This runbook is intentionally compact and execution-first.

---

## Phase Boundary (Current)
We are currently finishing framework operations, not running full live discovery yet.

Current completion target:
- Framework + scorecard + sector maps + source taxonomy + pain worksheet + wedge template + this runbook.

Do not begin deep live collection until phase transition is confirmed.

---

## End-to-End Flow

1. Sector pass setup
2. Disruption signal capture (taxonomy-guided, white-paper first)
3. Reverse pain hypothesis mapping
4. Bottom-up falsification + pain normalization (worksheet)
5. Pain triage + clustering
6. Wedge generation (template)
7. Score + kill pass
8. Shortlist synthesis
9. Review handoff

---

## Hard Kill Criteria (Apply Early, Not Late)
Default action is **kill/deprioritize** if any one criterion is true after first-pass evidence review:

1. **Buyer is not concretely identifiable** (can’t name role, budget owner, and acquisition path).
2. **Pain is not recurring/high-friction** (infrequent annoyance, not workflow failure).
3. **ROI cannot be made measurable in 30–60 days**.
4. **Current workaround is “good enough” for target buyer segment**.
5. **MVP requires broad platform build or heavy integrations** to deliver value.
6. **Willingness-to-pay signal is weak/absent** after bottom-up checks.
7. **Compliance/procurement drag is too high for fast-cashflow goal**.

Override only when there is a strong, explicit counter-signal documented in the evidence pack.

---

## Step 1 — Sector Pass Setup
For each target sector:
- define 3–5 workflow zones from sector map
- define “must-answer” questions by zone
- pre-assign evidence targets using source taxonomy

**Output:** sector question sheet + collection targets.

---

## Step 2 — Disruption Signal Capture (Guided, Not Random)
Collect top-down disruption evidence according to taxonomy guardrails:
- minimum 3 top-down artifacts
- at least 2 must be consulting-firm white papers/reports

Annotate each artifact with:
- source type
- date
- workflow zone(s) affected
- disruption claim(s)
- expected time horizon (0–12 / 12–24 / 24–36 months)
- confidence hint (H/M/L)

**Output:** sector disruption map + candidate disruption hypotheses.

---

## Step 3 — Reverse Pain Hypothesis Mapping
Translate disruption claims into testable operator pain hypotheses.

Rules:
- one hypothesis = one workflow failure prediction
- name the first role likely to feel it
- define one measurable ROI candidate per hypothesis
- no vague trend statements without workflow impact

**Output:** reverse-mapped hypothesis set for sector.

---

## Step 4 — Bottom-Up Falsification + Pain Normalization
Use bottom-up sources to verify/falsify reverse hypotheses, then normalize confirmed pain into `pain_mining_worksheet` rows.

Promote only promotion-ready records:
- concrete workflow failure
- repeated bottom-up signal
- ROI metric candidate present
- buyer ownership at least partial

Deprioritize or kill vague/non-operational pain.

**Output:** validated pain inventory + falsification notes.

---

## Step 5 — Pain Triage + Clustering
Group validated pain records by workflow failure pattern.

Promote only records that are:
- operationally concrete,
- repeat-validated from bottom-up signals,
- tied to a plausible ROI metric,
- linked to a clear buyer role.

**Output:** ranked pain clusters with confidence labels.

---

## Step 6 — Wedge Generation
For top pain clusters, create candidate wedges using `candidate_wedge_template`.

Constraints:
- narrow promise
- overlay-first where possible (avoid system replacement)
- low integration burden at MVP
- measurable 30–60 day impact

**Output:** candidate wedge set (per sector).

---

## Step 7 — Score + Kill Pass
Apply `old_west_gold_scorecard` to each candidate.

Default actions:
- kill weak/fuzzy candidates early
- keep only candidates with clear buyer + measurable ROI + build fit
- require acceptable tool track-record fit (build stack realism)
- require acceptable campaign fit (clear marketable before/after story)

Recommended thresholds (directional):
- 50+: strong pursue
- 40–49: narrow/refine
- <40: deprioritize unless compelling hidden edge

**Output:** scored candidate table + killed list with rationale.

---

## Step 8 — Shortlist Synthesis
Build cross-sector shortlist.

For each shortlisted wedge include:
- who buys
- problem intensity/frequency
- ROI story
- MVP boundary
- tool track-record fit (which build path is most realistic)
- campaignability (hook + channel fit)
- top 2 risks
- why now
- confidence level

Also include:
- what was killed and why
- where evidence remains weak

**Output:** review-ready shortlist memo.

---

## Step 9 — Review Handoff
Produce concise handoff package for decision:
- top wedges (ranked)
- kill log
- assumptions to test next
- proposed validation sequence

Stop here for review before committing deep validation spend.

---

## Operating Rules

### Rule 1: Evidence over elegance
A clean narrative without source-backed pain does not pass.

### Rule 2: Kill quickly
Weak ideas consume disproportionate time. Cut aggressively.

### Rule 3: Keep scope narrow
Prefer one painful workflow solved well vs broad platform ambition.

### Rule 4: Confidence tags mandatory
Mark all major claims H/M/L.

### Rule 5: Preserve continuity in files
Treat filesystem as project brain; keep artifacts explicit and resumable.

---

## Lightweight Cadence (Suggested)
Per sector execution cycle:
1. Collect
2. Normalize
3. Score
4. Kill
5. Synthesize

Then move to next sector. Avoid mixing unfinished cycles across sectors.

---

## Token Budget Guardrails (Live Collection)
Use budget as a forcing function for focus and kill discipline.

### Suggested budget envelope
- **Phase 2 total (initial live collection): 250k–450k tokens**
- **Per sector cap (first pass): 70k–120k tokens**
- **Per wedge investigation cap (before kill/pursue): 12k–25k tokens**
- **Finalist deepening reserve: 40k–90k tokens**

### Spend cadence
- **Sprint 1 (discovery sweep):** ~35% of budget
- **Sprint 2 (falsification + narrowing):** ~40% of budget
- **Sprint 3 (finalist strengthening):** ~25% of budget

### Budget stop-rules
- Pause any wedge that hits 60% of its cap without improving confidence.
- Auto-kill any wedge that reaches cap with unresolved buyer/ROI ambiguity.
- Do not exceed sector cap unless at least one wedge is already shortlist-grade.

### Minimum evidence before extra spend
Before increasing spend on a wedge, require all three:
1. clear buyer role and reachable channel,
2. measurable ROI metric with plausible baseline,
3. at least one bottom-up signal of willingness-to-pay.

---

## Definition of “Ready for Review”
A sector is review-ready when it has:
- minimum source mix met
- pain inventory completed
- candidate wedges scored
- kill log documented
- top 2–4 wedges with clear ROI stories

Framework phase is review-ready when these operating docs are complete and coherent with existing framework artifacts.
