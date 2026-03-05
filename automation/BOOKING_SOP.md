# Booking SOP (Human-in-the-Loop)

## Goal
Use browser automation to speed up bookings while keeping Omar as the final approver before any purchase.

## Scope (Phase 1)
- Rides: Uber/Lyft
- Flights: Google Flights + airline checkout handoff
- Movies: showtimes + seat selection + checkout handoff

## Safety Rules
1. **Never submit final payment without explicit approval.**
2. **Stop on final review/checkout page** and provide a summary.
3. **No autofill of CVV/security codes** unless asked in-session.
4. **If price changes materially** (>
   - $5 rides
   - $25 flights
   - $3 movie tickets
   ), pause and re-confirm.
5. **If uncertainty exists (policy, cancellation terms, baggage, seat class), ask.**

## Standard Workflow
1. Confirm constraints
   - Time windows
   - Budget ceiling
   - Preferred providers
   - Must-haves (nonstop, seat type, pickup priority, etc.)
2. Search and shortlist 2–4 options.
3. Present concise comparison (price, timing, tradeoffs).
4. Proceed with selected option and fill required fields.
5. Halt at final confirmation/payment.
6. Ask: “Approve placing this order?”
7. Execute only after explicit yes.
8. Return confirmation details and receipt location.

## Domain Playbooks

### A) Rides (Uber/Lyft)
- Inputs: pickup, dropoff, latest arrival, ride type preference.
- Compare ETA + price across tiers.
- Default to best value unless speed is priority.
- Stop before final “Confirm Ride” if surge changed >$5 from quoted.

### B) Flights
- Inputs: dates/flexibility, cabin, bags, loyalty preference, max stops.
- Prioritize nonstop + total trip time + total cost (with bag fees).
- Capture fare rules and cancellation terms before handoff.
- Stop at airline checkout review page.

### C) Movies
- Inputs: title, theater radius, format (IMAX/standard), time window, seats.
- Compare 2–3 showtimes with total out-the-door cost.
- Place selected seats and stop at final payment confirmation.

## Output Template (Before Final Approval)
- **Provider:**
- **Total Price:**
- **Key Details:**
- **Policy Notes:**
- **Delta vs initial quote:**
- **Ready to place order? (yes/no)**

## Logging
- Record completed bookings in daily memory with:
  - what was booked
  - final price
  - any friction points to improve automation flow
