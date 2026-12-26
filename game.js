/* Meltmail — pure game logic (browser + Node tests share this file). */
(function (root) {
  'use strict';
  var CATEGORIES = [
    { id: 'cocoa',  label: 'Cocoa',  key: '←', color: '#b5502a' },
    { id: 'letter', label: 'Letter', key: '↑', color: '#2a5d8a' },
    { id: 'toy',    label: 'Toy',    key: '→', color: '#c98a12' },
    { id: 'pine',   label: 'Pine',   key: '↓', color: '#2e6b46' }
  ];
  var STAMPS = [
    { id:'fox', name:'Snow Fox', rarity:'Common' }, { id:'owl', name:'Post Owl', rarity:'Common' },
    { id:'sled', name:'Red Sled', rarity:'Common' }, { id:'cocoa', name:'Cocoa Tin', rarity:'Common' },
    { id:'mitten', name:'Lost Mitten', rarity:'Common' }, { id:'bell', name:'Sleigh Bell', rarity:'Rare' },
    { id:'lantern', name:'Lantern', rarity:'Rare' }, { id:'skate', name:'Ice Skate', rarity:'Rare' },
    { id:'aurora', name:'Aurora Postmark', rarity:'Rare' }, { id:'crown', name:'Ice Crown', rarity:'Epic' },
    { id:'yeti', name:'Polite Yeti', rarity:'Epic' }, { id:'golden', name:'Golden Parcel', rarity:'Legendary' }
  ];
  // Deterministic RNG (mulberry32) so the daily route is identical for everyone.
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function dailySeed(dateStr) { // 'YYYY-MM-DD' -> int
    var h = 2166136261;
    for (var i = 0; i < dateStr.length; i++) { h ^= dateStr.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  // One parcel: kind = category id | 'yeti' | 'golden'. Golden sorts anywhere.
  function nextParcel(rand, round) {
    var r = rand();
    var yetiChance = Math.min(0.10 + round * 0.004, 0.20);
    if (r < yetiChance) return { kind: 'yeti' };
    if (r < yetiChance + 0.06) return { kind: 'golden' };
    return { kind: CATEGORIES[Math.floor(rand() * 4)].id };
  }
  function sequence(seed, n) {
    var rand = rng(seed), out = [];
    for (var i = 0; i < n; i++) out.push(nextParcel(rand, i));
    return out;
  }
  /* Score one action.
     action: category id, or 'bury'. snowLeft: 1 (fully covered) .. 0 (revealed).
     Earlier correct guess = more points: that is the whole game. */
  function scoreAction(parcel, action, snowLeft, combo) {
    snowLeft = Math.max(0, Math.min(1, snowLeft));
    combo = Math.max(0, combo | 0);
    var mult = 1 + Math.min(combo, 8) * 0.25; // x1 .. x3
    if (parcel.kind === 'yeti') {
      if (action === 'bury') return { points: Math.round(150 * mult), correct: true, combo: combo + 1, timeDelta: 0, note: 'Yeti buried. He waves thanks.' };
      return { points: -150, correct: false, combo: 0, timeDelta: -3, note: 'You mailed the yeti. He is not pleased.' };
    }
    if (action === 'bury') return { points: -30, correct: false, combo: 0, timeDelta: 0, note: 'That was a real parcel, buried.' };
    var ok = parcel.kind === 'golden' || parcel.kind === action;
    if (!ok) return { points: -50, correct: false, combo: 0, timeDelta: 0, note: 'Wrong chute.' };
    var base = parcel.kind === 'golden' ? 300 : 100;
    var early = Math.round(200 * snowLeft * snowLeft); // guessing blind pays
    return { points: Math.round((base + early) * mult), correct: true, combo: combo + 1, timeDelta: 0,
             note: snowLeft > 0.66 ? 'Blind sort! Full snow bonus.' : snowLeft > 0.33 ? 'Half-melted. Nice read.' : 'Safe sort.' };
  }
  function drawStamp(rand, score) {
    var r = rand(), luck = Math.min(score / 6000, 0.12); // good rounds nudge rarity, never guarantee
    if (r < 0.02 + luck * 0.25) return STAMPS[11];
    if (r < 0.10 + luck) return STAMPS[9 + Math.floor(rand() * 2)];
    if (r < 0.38 + luck) return STAMPS[5 + Math.floor(rand() * 4)];
    return STAMPS[Math.floor(rand() * 5)];
  }
  function grade(score) {
    if (score >= 5000) return 'Postmaster of the Blizzard';
    if (score >= 3500) return 'Senior Snow Sorter';
    if (score >= 2000) return 'Lantern Route Regular';
    if (score >= 1000) return 'Apprentice, Warming Up';
    return 'Still Thawing';
  }
  var api = { CATEGORIES: CATEGORIES, STAMPS: STAMPS, rng: rng, dailySeed: dailySeed,
              nextParcel: nextParcel, sequence: sequence, scoreAction: scoreAction,
              drawStamp: drawStamp, grade: grade };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Meltmail = api;
})(typeof window !== 'undefined' ? window : globalThis);
