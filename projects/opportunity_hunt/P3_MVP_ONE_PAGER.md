# P3 Lightweight PMOS — MVP One-Pager (Scope Lock)

## Product
**Working name:** P3 Lightweight PMOS

## Core Job-To-Be-Done
Help small landlords/property operators keep tenant requests from slipping by giving them one clear request-to-resolution workflow.

## ICP (v1)
- Self-managing landlords / small property operators
- Roughly 5–50 units
- Currently using spreadsheets + mixed low-end tools
- Need operational clarity more than full-suite complexity

## Primary User
Owner-operator or operations assistant.

## Problem Statement (v1)
Requests arrive from multiple channels, tracking is inconsistent, follow-through gets messy, and unresolved items age without visibility.

## v1 Promise (Campaign-ready)
**“Stop losing track of tenant issues. See what’s open, overdue, and done — in one place.”**

---

## MVP Scope (Must Ship)

### 1) Request Inbox
- Create request (manual entry)
- Basic metadata: unit, tenant, issue type, created date

### 2) Priority + Ownership
- Priority levels: Low / Medium / High
- Assign owner

### 3) Status Workflow
- Open → In Progress → Waiting → Closed
- Status changes logged to timeline

### 4) Unit/Tenant Timeline
- Chronological activity history per request and per unit/tenant

### 5) Weekly Digest
- Unresolved requests
- Aging buckets
- Overdue flags

---

## Out of Scope (Hard No for v1)
- Payment processing
- Accounting/reporting suite
- Vendor marketplace
- Deep integrations
- Broad AI automation features
- Custom workflow engines

---

## UX Requirements (Lean + Familiar)
- List-detail layout
- Minimal clicks for status updates
- Clear empty states and first-action prompts
- Mobile-friendly web experience (responsive)

---

## Instrumentation Events (Required)
- signup_started
- first_request_created
- first_request_closed
- weekly_digest_opened
- return_session_week1
- return_session_week2

---

## Acceptance Criteria (Ship Gate)
A build is acceptable when:
1. End-to-end core workflow works for 3 test scenarios
2. First-value path is understandable without live help
3. Event instrumentation is firing for required events
4. Scope remains within v1 boundary

---

## 30-Day POC Targets (for reassessment)
- Activation >= 60%
- Week-1 retention >= 35%
- Week-2 retention >= 25%
- Median core actions/user/week >= 3

---

## Known Risks
1. “Just another tool” perception
2. Low urgency among some micro-landlords
3. Scope creep toward full PM suite

## Risk Controls
- Force first-value in <20 min
- Weekly digest habit loop
- Strict feature freeze windows

---

## Build Principle
**Speed with evidence:** ship fast, measure behavior, reassess with data.
