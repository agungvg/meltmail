# PoC / verification report — Meltmail (2026-12-26)

## Jam rules verified (official sources)
- Event page: https://events.run.game/events/winterjam/ — "Snow Surprise", 25-day jam,
  $20,000 prize pool, free to enter, 50,000 free credits, build in Game Studio or rundot
  CLI, publish public, enter via "Enter the jam" in Creator Hub before Jan 11 12:00 PT.
- Official rules: https://policy.run.world/winterjam-rules.html — Entry Period
  Dec 17, 2026 12:00 PT → Jan 11, 2027 12:00 PT; voting Jan 11–15; no purchase necessary;
  18+; resident of a country where the payment processor (Tipalti) can legally issue
  payouts; prizes in USD: Editor's Choice $10,000 / $3,000 / $2,000 / $1,000 / $850 / $700 /
  $600 / $500 / $450 / $400 + Community Choice $500 = $20,000, paid via Tipalti.
- Indonesia eligibility: rules exclude only sanctioned/restricted countries; Tipalti
  publicly lists Indonesia among supported payout/tax-ID countries (NPWP) and states
  restrictions are OFAC-sanctioned jurisdictions — Indonesia is not one.
  https://help.tipalti.com/hc/en-us/articles/30607373133719-Non-US-tax-collection
- Scoring: 40% player metrics, 40% editorial fun/polish/originality, 20% theme use.
- Crowd check 2026-12-26: dozens of Snow Surprise games already public on run.world
  (published Dec 17–25) — crowded, but 11 paid places and a $400 floor; metrics weight
  means publishing early matters more than polishing late.

## Build verification
- `npm test` → PASS 21 assertions (daily-seed determinism, snow-bonus curve 300/150/100,
  yeti/bury/golden rules, combo cap, parcel mix, stamp rarity bounds).
- Headless Chromium screenshots viewed: phone intro, phone gameplay (frost melt mid-reveal,
  bonus readout, four chutes), desktop intro. PNG in `screenshots/`.
- `npm run build` produces `dist/` (index.html, style.css, game.js, assets/logo.png)
  in the static shape `rundot deploy` uploads.
- No secrets in repo (grep clean before push). No account, registration, or submission
  was performed — RUN publish + "Enter the jam" await the creator's tap (see draft).

## Gaps / not yet done
- Not yet published on RUN (needs creator login; no RUN session on this machine).
- RUN SDK leaderboards/accounts not wired — platform features attach at publish time.
- Participant count is not published by RUN; crowd estimate is from public listings only.
