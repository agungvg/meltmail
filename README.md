# Meltmail — sort it before the snow melts

![Meltmail coin](assets/logo.png)

A 60-second sorting game for the **RUN Winter Jam** theme **"Snow Surprise"**
(something unexpected waiting in the snow).

Parcels arrive buried under snow. The melt slowly reveals what is inside — a cocoa tin,
a letter, a toy star, a pine sapling… or a yeti. Sort each parcel into its chute by
swipe, tap, or arrow keys. **The earlier you guess, the more it pays**: a blind sort at
full snow cover scores 300, a safe fully-melted sort scores 100. Mail the yeti and he
costs you 150 points and 3 seconds; tap the parcel to bury him in the snowbank instead.
Golden parcels sort anywhere for triple base points.

- **Playable in under 10 seconds**, guest mode, no account, no purchases
- **Daily route**: everyone gets the identical parcel sequence each day (seeded), plus a free random route
- **Combo multiplier** up to ×3, melt speed rises as the route goes on
- **12-stamp collectible book** (Common → Legendary), earned per finished route, stored on-device
- **Share card**: one-tap PNG receipt with score, grade, and stamp
- Mobile-first, keyboard + swipe + tap, reduced-motion respected, ambient snowfall

## Run it
Open `index.html` in any browser, or serve the folder:
`python3 -m http.server` then visit the page. `?demo=1` starts a free route immediately.

## Test / build
```
npm test     # 21 assertions on the shared game logic (game.js)
npm run build  # copies the static game into dist/ for rundot deploy
```

## Publish to RUN (jam route)
Entries must be built in Game Studio or with the rundot CLI, published public on RUN,
then entered via "Enter the jam" in Creator Hub before **Jan 11, 2027, 12:00 PT**.
See `SUBMISSION-DRAFT.md` for the exact steps. This repo is the source + playable proof;
the RUN publish itself needs the creator's account login.

Original game by Agung Premana (GitHub: agungvg), Indonesia. No copyrighted characters or art;
all icons are hand-drawn SVG, the coin logo is generated in-repo. The game is a free local
simulation — no real parcels, prizes, or purchases inside it.
