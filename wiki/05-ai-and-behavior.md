# AI & Behavior

## AI ()

The M9 beta notes list known AI bugs (e.g. AI sinking into geometry on some maps).

## AI (invented, simplified)

- Each AI car gets `aiSkill` in [0.75, 1.0) at spawn.
- Steering: proportional control toward a lookahead point
  ~14 track samples ahead on the centerline; steering demand
  clamped to [-1, 1].
- Speed: target = class max x skill, reduced to 55%/80% for
  sharp/medium upcoming curvature; brakes when overspeed.
- Powerups: collects pads like the player (2-slot inventory);
  fires with probability ~0.25 x skill per second.
- No rubber-banding, pack logic, or taunts — noted in
  KNOWN_ISSUES.

AI cars wreck and spin like the player; wrecked cars are
excluded from ranking.
