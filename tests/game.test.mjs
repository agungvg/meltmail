import { createRequire } from 'node:module';
import assert from 'node:assert';
const M = createRequire(import.meta.url)('../game.js');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };

// Daily route is deterministic and identical for every player
const a = M.sequence(M.dailySeed('2026-12-26'), 60).map(p => p.kind).join(',');
const b = M.sequence(M.dailySeed('2026-12-26'), 60).map(p => p.kind).join(',');
const c = M.sequence(M.dailySeed('2026-12-27'), 60).map(p => p.kind).join(',');
ok(a === b, 'same day, same route');
ok(a !== c, 'different day, different route');

// Early (blind) correct sort pays strictly more than a melted safe sort
const blind = M.scoreAction({ kind: 'cocoa' }, 'cocoa', 1, 0);
const half  = M.scoreAction({ kind: 'cocoa' }, 'cocoa', 0.5, 0);
const safe  = M.scoreAction({ kind: 'cocoa' }, 'cocoa', 0, 0);
ok(blind.points === 300 && half.points === 150 && safe.points === 100, 'snow bonus curve 300/150/100');
ok(blind.correct && blind.combo === 1, 'combo builds');

// Wrong chute, buried parcel, yeti rules
ok(M.scoreAction({ kind: 'toy' }, 'pine', 0.5, 4).points === -50, 'wrong chute -50, combo reset');
ok(M.scoreAction({ kind: 'toy' }, 'pine', 0.5, 4).combo === 0, 'combo resets');
ok(M.scoreAction({ kind: 'letter' }, 'bury', 0.5, 0).points === -30, 'burying real parcel -30');
const yetiMailed = M.scoreAction({ kind: 'yeti' }, 'cocoa', 0.5, 3);
ok(yetiMailed.points === -150 && yetiMailed.timeDelta === -3, 'mailing yeti -150 and -3s');
ok(M.scoreAction({ kind: 'yeti' }, 'bury', 0.5, 0).points === 150, 'burying yeti +150');

// Golden sorts anywhere, combo multiplier caps at x3
ok(M.scoreAction({ kind: 'golden' }, 'pine', 0, 0).points === 300, 'golden any chute');
ok(M.scoreAction({ kind: 'cocoa' }, 'cocoa', 0, 99).points === 300, 'combo multiplier capped x3');

// Parcel mix over a long route: yeti present but minority, all categories appear
const seq = M.sequence(12345, 4000);
const count = k => seq.filter(p => p.kind === k).length;
ok(count('yeti') > 200 && count('yeti') < 900, 'yeti share sane: ' + count('yeti'));
for (const cat of M.CATEGORIES) ok(count(cat.id) > 500, cat.id + ' appears: ' + count(cat.id));
ok(count('golden') > 100, 'golden appears: ' + count('golden'));

// Stamp draw: rarity ordering, legendary stays rare even at high score
const rand = M.rng(7); let legendary = 0, common = 0;
for (let i = 0; i < 20000; i++) { const s = M.drawStamp(rand, 6000); if (s.rarity === 'Legendary') legendary++; if (s.rarity === 'Common') common++; }
ok(legendary / 20000 < 0.08, 'legendary <8% at max luck: ' + legendary);
ok(common > legendary * 3, 'commons dominate');
ok(M.STAMPS.length === 12, '12 stamps');
ok(M.grade(6000).includes('Postmaster') && M.grade(0) === 'Still Thawing', 'grades');

console.log(`PASS ${n} assertions`);
