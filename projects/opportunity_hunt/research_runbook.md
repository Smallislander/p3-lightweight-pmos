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
2. Source collection (taxonomy-guided)
3. Pain normalization (worksheet)
4. Pain triage + clustering
5. Wedge generation (template)
6. Score + kill pass
7. Shortlist synthesis
8. Review handoff

---

## Step 1 — Sector Pass Setup
For each target sector:
- define 3–5 workflow zones from sector map
- define “must-answer” questions by zone
- pre-assign evidence targets using source taxonomy

**Output:** sector question sheet + collection targets.

---

## Step 2 — Source Collection (Guided, Not Random)
Collect evidence according to taxonomy guardrails:
- minimum 2 top-down artifacts
- minimum 6 bottom-up artifacts
- minimum 3 buyer/market artifacts

Annotate each artifact with:
- source type
- date
- workflow zone
- claim(s) supported
- confidence hint (H/M/L)

**Output:** sector evidence pack.

---

## Step 3 — Pain Normalization
Convert evidence into `pain_mining_worksheet` records.

Rules:
- one row = one distinct recurring pain
- include at least one source snippet
- define one measurable ROI candidate per pain
- no speculative rows without evidence

**Output:** pain inventory for sector.

---

## Step 4 — Pain Triage + Clustering
Group pain records by workflow failure pattern.

Promote only promotion-ready records:
- concrete workflow failure
- source-backed
- ROI metric candidate present
- buyer ownership at least partial

Deprioritize vague/non-operational pain.

**Output:** ranked pain clusters with confidence labels.

---

## Step 5 — Wedge Generation
For top pain clusters, create candidate wedges using `candidate_wedge_template`.

Constraints:
- narrow promise
- overlay-first where possible (avoid system replacement)
- low integration burden at MVP
- measurable 30–60 day impact

**Output:** candidate wedge set (per sector).

---

## Step 6 — Score + Kill Pass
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

## Step 7 — Shortlist Synthesis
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

## Step 8 — Review Handoff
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

## Definition of “Ready for Review”
A sector is review-ready when it has:
- minimum source mix met
- pain inventory completed
- candidate wedges scored
- kill log documented
- top 2–4 wedges with clear ROI stories

Framework phase is review-ready when these operating docs are complete and coherent with existing framework artifacts.
