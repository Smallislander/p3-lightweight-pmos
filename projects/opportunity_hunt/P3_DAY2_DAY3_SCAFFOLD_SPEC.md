# P3 Lightweight PMOS — Day 2–3 Build Scaffold Spec

## Purpose
Define the minimum technical scaffold so coding agents can build quickly with low ambiguity.

## Build Priorities (Day 2–3)
1. Data model + migrations
2. Core API endpoints
3. Core page map + UI skeleton
4. Event instrumentation hooks

---

## 1) Data Model (MVP)

## Entities

### User
- id
- email
- name
- role (owner / assistant)
- created_at

### Property
- id
- user_id (owner)
- name
- address
- created_at

### Unit
- id
- property_id
- unit_label
- created_at

### Tenant
- id
- unit_id
- full_name
- email (optional)
- phone (optional)
- created_at

### Request
- id
- unit_id
- tenant_id (nullable)
- title
- description
- issue_type (maintenance / billing / lease / other)
- priority (low / medium / high)
- status (open / in_progress / waiting / closed)
- owner_user_id
- created_at
- updated_at
- closed_at (nullable)
- due_at (nullable)

### RequestEvent (timeline)
- id
- request_id
- actor_user_id (nullable for system events)
- event_type (created / priority_changed / owner_changed / status_changed / note_added)
- event_payload_json
- created_at

### WeeklyDigestSnapshot (optional MVP-lite)
- id
- user_id
- unresolved_count
- overdue_count
- aging_bucket_json
- generated_at

---

## 2) API Surface (MVP)

## Auth
- POST /auth/signup
- POST /auth/login

## Core resources
- GET/POST /properties
- GET/POST /properties/:id/units
- GET/POST /units/:id/tenants

## Requests
- GET /requests?status=&priority=&owner=&property_id=
- POST /requests
- PATCH /requests/:id (priority, owner, status, due_at)
- GET /requests/:id

## Timeline
- GET /requests/:id/events
- POST /requests/:id/events (note/manual event)

## Digest
- GET /digest/weekly/preview
- POST /digest/weekly/generate (manual trigger in MVP)

## Metrics events
- POST /events/track

---

## 3) Page Map / UI Skeleton

## Public
- /signup
- /login

## App
- /dashboard
  - cards: open, in-progress, waiting, overdue
  - quick actions: new request, update status

- /requests
  - list + filters
  - columns: priority, status, owner, due, updated

- /requests/:id
  - request detail
  - status controls
  - timeline/events panel

- /units/:id
  - unit detail + related requests

- /digest
  - weekly digest preview

---

## 4) State & Interaction Rules
- Every status/priority/owner change writes a `RequestEvent`.
- Closing a request sets `closed_at` and status=closed.
- Due date past + status != closed => overdue=true (derived).
- Default request sort: overdue desc, priority desc, updated_at desc.

---

## 5) Instrumentation (must wire in scaffold)
Events to emit at first viable points:
- signup_started
- first_request_created
- first_request_closed
- weekly_digest_opened
- return_session_week1
- return_session_week2

Implementation note:
- Use a simple event table or lightweight analytics provider wrapper.

---

## 6) Testing / Verification Checklist (Day 3 exit)

### API sanity
- [ ] Create property/unit/tenant
- [ ] Create request
- [ ] Update request status
- [ ] Retrieve timeline

### UI sanity
- [ ] Request appears in list after creation
- [ ] Status change reflects immediately
- [ ] Timeline shows change event
- [ ] Dashboard counters update

### Instrumentation sanity
- [ ] signup_started fires
- [ ] first_request_created fires
- [ ] first_request_closed fires (test flow)

---

## 7) Non-Goals for Day 2–3
- Advanced permission models
- Multi-org support
- Third-party integration pipelines
- Complex notification routing
- UI polish beyond functional clarity

---

## 8) Day 3 Exit Criteria
We can proceed to Day 4+ only if:
1. End-to-end request lifecycle works,
2. timeline logging works,
3. core metrics events are firing,
4. no blocker requires founder debugging intervention.
