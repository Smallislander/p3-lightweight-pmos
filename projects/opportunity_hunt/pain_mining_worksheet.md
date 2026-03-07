# Old West Gold — Pain-Mining Worksheet

## Purpose
Capture operator pain in a consistent, scoreable format that supports wedge generation and quick kill decisions.

Use one worksheet row per distinct pain pattern.

---

## How to Use
1. Pull bottom-up artifacts (threads, reviews, complaints, job posts).
2. Normalize each recurring pain into one row.
3. Fill only what evidence supports; do not guess.
4. Tag confidence and source count.
5. Promote high-quality rows into wedge candidates.

---

## Worksheet Fields (Copy/Paste Template)

### Pain Record ID
- Format: `SECTOR-PAIN-###`
- Example: `PM-PAIN-004`

### Sector
- Property management / Logistics-field service / Local service ops / Other

### Workflow Zone
- Intake / Dispatch / Follow-up / Scheduling / Invoicing / Reporting / etc.

### Role Feeling the Pain
- Who is affected most?
- Example: Maintenance coordinator, dispatch manager, office admin, owner-operator

### Pain Statement (1 sentence)
- Write the pain as a concrete workflow failure.
- Example: "Maintenance requests arrive via text/email/portal and get lost before triage."

### Failure Mode
- What breaks operationally?
- Lost request / delayed response / duplicate work / missed handoff / no visibility / etc.

### Trigger / Context
- When does this happen?
- High volume periods, after-hours, handoffs, job closeout, etc.

### Frequency Signal
- Daily / Weekly / Monthly / Sporadic
- Include any evidence phrase from source

### Impact Type
- Revenue leakage / Time loss / Customer dissatisfaction / Team stress / Rework / Cash delay

### Impact Evidence
- Direct quote or observed consequence
- Example: "We spend 2 hours every night just cleaning up scheduling texts."

### Current Workaround
- Spreadsheet / Phone calls / Sticky notes / Group chat / Manual reminders / etc.

### Existing Tool Mentioned
- If yes, list tool and why it fails

### Emotional Heat (1–5)
- 1 = mild annoyance
- 5 = strong frustration / urgent language / repeated complaints

### Buyer Ownership Clarity
- Clear / Partial / Unclear
- Who would likely pay to fix this?

### ROI Metric Candidate
- One measurable before/after metric
- Example: average response time, quote-to-booking conversion, days-to-invoice

### AI-Build Fit Note
- Why this pain is (or is not) a good fit for moderate-complexity workflow SaaS

### Confidence
- H / M / L (per taxonomy rules)

### Sources (minimum one)
- Link or citation snippet
- Keep short but auditable

---

## Optional Scoring Add-On (for triage)
Score each pain quickly (1–5):
- Intensity
- Frequency
- Buyer clarity
- ROI measurability
- Build fit

**Triage score = sum (max 25)**

### Quick interpretation
- 20–25: strong pain candidate for wedge generation
- 15–19: promising, needs better evidence or narrowing
- <15: likely deprioritize unless strategic context is exceptional

---

## Quality Bar
A pain record is "promotion-ready" only if it has:
- a concrete workflow failure statement
- at least one source snippet
- one candidate ROI metric
- at least partial buyer ownership clarity

If missing any of the above, keep in backlog and do not generate wedge yet.

---

## Quick Example (Filled)
- **Pain Record ID:** LS-PAIN-002
- **Sector:** Local service ops
- **Workflow Zone:** Quote follow-up
- **Role Feeling the Pain:** Office manager
- **Pain Statement:** Sent estimates are not consistently followed up, causing preventable booking loss.
- **Failure Mode:** Lost follow-up / no ownership
- **Trigger / Context:** Busy days with multiple inbound calls
- **Frequency Signal:** Daily
- **Impact Type:** Revenue leakage
- **Impact Evidence:** "Half our estimates go cold unless I chase manually."
- **Current Workaround:** Spreadsheet + calendar reminders
- **Existing Tool Mentioned:** CRM present but not used consistently
- **Emotional Heat:** 4
- **Buyer Ownership Clarity:** Clear (owner/operator)
- **ROI Metric Candidate:** Quote-to-booking conversion within 14 days
- **AI-Build Fit Note:** Strong workflow + reminder orchestration fit
- **Confidence:** M
- **Sources:** [forum thread], [review complaint]
