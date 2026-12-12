# Game Design

## design

Pocket Powerup Racer is a cartoonish top-down combat racer: grid start,
laps around a closed circuit, pickups grant one of eight
weapons, health bars absorb hits, wrecked cars spin out,
positions are scored live, and fans (earned by hits, stunts,
and wins) gate progression through a drum-menu event map.
AI rivals use pack tuning, skill/aggression settings, and
their own powerup logic.

## systems

- **Car physics**: acceleration/brake/reverse, speed-scaled
  steering, off-road drag, nitro multiplier, shock slow
  field, spin-out state.
- **Pickups**: 10 pads per lap cycling through the 8 powerup
  types; a car holds 2 in a queue; respawn after 6 s.
- **Combat**: elastic car-car collisions with damage on
  hard impacts; homing Shunt projectile; Bolt triple shot;
  Mine AoE with 0.5 s arm; Barge close-range shove; Shock
  dome ahead of leader; Shield = 2 absorbed hits, 10 s,
  double mass; Repair +60 health (max = class health x20).
- **AI**: lookahead steering to a point 14 samples ahead,
  curve-based speed targets, skill factor 0.75-1.0, random
  powerup use scaled by skill.
- **Race flow**: 3.5 s countdown, laps per event (2-3),
  finish marks cars done, results when player finishes and
  field clears or 300 s timeout; fans = finish base +
  position bonus.
- **Presentation**: camera follows player, HUD shows
  position/lap/time/health/inventory/fans, toasts for awards.
