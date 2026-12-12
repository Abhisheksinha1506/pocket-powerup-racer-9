'use strict';
const DATA = {
  // Barge, Shunt, Shock, Mine, Bolt, Repair, Shield, Nitro.
  powerups: {
    Nitro:  { color: '#39e07a', desc: 'speed boost above top speed; invulnerable' },
    Barge:  { color: '#ff5533', desc: 'short-range AoE ring, knocks cars sideways' },
    Shunt:  { color: '#ff2244', desc: 'homing projectile, flips target' },
    Shock:  { color: '#3399ff', desc: 'dome AoE ahead of race leader, slows' },
    Mine:   { color: '#ffaa22', desc: 'dropped hazard, explodes on contact' },
    Bolt:   { color: '#aaddff', desc: 'straight-line projectile x3' },
    Repair: { color: '#55ff88', desc: 'restores 3 health bars' },
    Shield: { color: '#ffffff', desc: '10s invulnerable, double mass' },
  },
  classes: {
    C: { name: 'Class C', speed: 1.0,  health: 5, mass: 1.0 },
    B: { name: 'Class B', speed: 1.12, health: 6, mass: 1.1 },
    A: { name: 'Class A', speed: 1.25, health: 7, mass: 1.2 },
    S: { name: 'Supercar', speed: 1.4, health: 8, mass: 1.3 },
  },
  cars: [
    { name: 'Stallion R', cls: 'C', color: '#cc3333' },
    { name: 'Desire', cls: 'C', color: '#3366cc' },
    { name: 'Brawler', cls: 'B', color: '#cc8833' },
    { name: 'Orchid', cls: 'B', color: '#aa44cc' },
    { name: 'WKL', cls: 'B', color: '#44aa55' },
    { name: 'Macerata', cls: 'A', color: '#ddaa22' },
    { name: 'Velocista', cls: 'A', color: '#8888ff' },
    { name: 'Reaper', cls: 'S', color: '#222222' },
  ],
  events: [
    { name: 'WELCOME, RACER', track: 'LA River Stormdrain Surge', diff: 'Beginner', laps: 2, cars: 8, goal: 'Finish 3rd or better' },
    { name: 'NITRO INTRO', track: 'LA River Glendale Straights', diff: 'Very Easy', laps: 2, cars: 10, goal: 'Finish 2nd or better' },
    { name: 'KNOW YOUR WEAPONS', track: 'LA River Stormdrain Surge', diff: 'Very Easy', laps: 2, cars: 10, goal: 'Use 3 powerups' },
    { name: 'SHOCK TO THE SYSTEM', track: 'Barcelona Speedway', diff: 'Very Easy', laps: 2, cars: 10, goal: 'Finish 3rd or better' },
    { name: 'CATALAN CROSSFIRE', track: 'Barcelona City Breach Wet', diff: 'Easy', laps: 3, cars: 12, goal: 'Shock 6 cars' },
    { name: 'BIG BEACH BATTLE', track: 'Brighton Seafront Strip', diff: 'Medium', laps: 3, cars: 12, goal: 'Finish 3rd or better' },
    { name: 'BEACHED', track: 'Brighton Seafront Strip', diff: 'Hard', laps: 3, cars: 12, goal: 'Finish winner' },
    { name: 'JUST DESERTS', track: 'Amboy Route 66', diff: 'Very Hard', laps: 3, cars: 12, goal: 'Earn 1000 Fans' },
  ],
  tracks: {
    'LA River Stormdrain Surge': [
      [100,700],[100,300],[300,180],[560,140],[780,220],[860,420],[720,560],[480,620],[240,600],[80,560],
    ],
    'LA River Glendale Straights': [
      [120,650],[160,380],[340,240],[620,220],[820,360],[840,560],[600,660],[300,680],[140,640],
    ],
    'Barcelona Speedway': [
      [140,640],[140,360],[320,200],[600,180],[800,320],[780,540],[560,640],[320,660],[160,600],
    ],
    'Barcelona City Breach Wet': [
      [120,620],[200,300],[420,160],[680,220],[820,420],[700,600],[460,660],[240,580],[140,540],
    ],
    'Brighton Seafront Strip': [
      [160,620],[140,340],[360,200],[640,180],[820,340],[780,560],[560,660],[320,640],[200,600],
    ],
    'Amboy Route 66': [
      [120,660],[120,420],[300,240],[560,200],[780,320],[860,520],[640,660],[360,680],[180,640],
    ],
  },
  physics: {
    accel: 60, brake: 140, maxSpeed: 190, reverse: 60,
    turnRate: 2.6, grip: 6.0, offroadMul: 0.45,
    nitroMul: 1.8, nitroTime: 1.6, shieldTime: 10,
    mineLife: 12, shuntLife: 8, bargeRange: 46,
  },
  fans: { hit: 6, shunt: 6, shock: 5, nitroOvertake: 8, finishBase: 50, winBonus: 200, goalBonus: 300 },
  lapsDefault: 2,
};
if (typeof module !== 'undefined') module.exports = DATA;
