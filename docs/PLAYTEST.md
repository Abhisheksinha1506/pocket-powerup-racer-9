# Playtest Notes — Pocket Powerup Racer Milestone 9 Beta

## Verified (headless)

`node game/tests/smoke.js` — 20/20 PASS:

- Track builds to a ~240-point closed centerline (~2400 px).
- Race lifecycle: title -> event select -> car select ->
  countdown -> racing -> results.
- Player accelerates, steers, progresses along laps, collects
  pickups (Nitro verified activating boost).
- All 8 powerups fire without error.
- Collision damages cars; AI cars drive the track; a full
  18,000-frame race reaches results and awards fans.

## Manual play notes

- Open `game/index.html`; Enter advances menus, arrows select,
  Enter confirms, Escape backs out.
- Throttle/steer/brake with arrows or WASD; Space/X/J fires
  the most recently collected power-up (inventory holds 2).
- Race ends when the player completes the event's laps (or
  after a 300 s safety timeout); results show position, time,
  and fans earned.

## Feel observations

- AI pace is deliberately spread via per-car skill factor;
  expect mid-pack finishes rather than dominant AI.
- Bolt fires 3 shots as a burst; Shunt homes on the car
  ahead on track; Shock targets a point ahead of the leader.
