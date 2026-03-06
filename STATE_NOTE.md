# STATE_NOTE.md — Session Handoff (2026-03-05 20:08 ET)

## Current Objective
Prepare for a fresh-session dry run of booking automation with token measurement and clean handoff at payment.

## What’s Working
- Main agent runtime is in host/direct mode (not sandbox-only flow).
- Gmail daily brief pipeline works from workspace:
  - `cd /home/agnt_/openclaw-writes && npm run daily-brief`
- Daily-brief cron exists and has succeeded:
  - ID: `ebb78345-0ca0-4c31-a582-af684af93391`
- Browser automation works in current Linux environment using headless Chromium + CDP.
- Google `gog` auth now works for account `agnt.smith88@gmail.com`.
- Calendar write verified: event created for Sat Mar 7, 2026 at 6:15 PM ET.

## Key Environment Notes
- No X server / `$DISPLAY`; headed Chrome is not viable in this host.
- For real human payment handoff, use Chrome Relay / attached-tab mode (not isolated headless).
- Recurring OpenClaw config drift has reintroduced invalid keys multiple times:
  - `commands.ownerDisplay`
  - `channels.whatsapp.enabled`
- `openclaw doctor --fix` removes these, but they can come back.

## Booking Test Details (Latest Mock)
- Movie: **Good Luck, Have Fun, Don't Die (2026)**
- Theater: **AMC Carolina Pavilion 22** (Charlotte area)
- Showtime: **Sat Mar 7, 6:15 PM**
- Seat: **F5**
- Ticket: **1 Adult**
- Price observed: **$14.47 + $2.19 + $0.34 = $17.00** (+ tax if any)

## Token Tracking Added
- Script: `scripts/token_usage_tracker.ts`
- npm script: `tokens:track`
- Usage:
  - `npm run tokens:track -- start booking-dry-run`
  - run test
  - `npm run tokens:track -- end booking-dry-run`
- Outputs written to: `logs/token-usage/`

## Immediate Next Steps (New Session)
1. Keep this thread short; continue in a fresh session.
2. Verify current context window/compaction state.
3. Run booking dry test with token tracker start/end.
4. Prefer attached-tab/Relay for handoff realism.
5. If config invalid again, run `openclaw doctor --fix` before testing.

## Helpful Quick Commands
```bash
# token tracker
npm run tokens:track -- start booking-dry-run
npm run tokens:track -- end booking-dry-run

# sanity checks
openclaw status --deep
openclaw browser status
openclaw sessions --json

# fix config drift if needed
openclaw doctor --fix
```
