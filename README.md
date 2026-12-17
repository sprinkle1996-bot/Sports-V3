# Sports V3

A modern, ad-free, current-iOS redesign of
[Sports V2](https://github.com/sprinkle1996-bot/Sports-V2-) — same
engine, new shell, in its own repository so V2 is untouched and keeps
working exactly as before. Enable GitHub Pages on `main` (root) and
add it to the Home Screen to run it side by side with V2.

## What's new in V3

- **Liquid Glass chrome** — translucent, blurred, saturated sticky
  header and a floating pill tab bar (Scores / Standings / News) that
  hovers over the content, iOS 26 style
- **Large-title header** with the date, kept compact so scores get
  the screen
- **Light + dark** — follows the system by default; the header button
  cycles Auto → Dark → Light and remembers the choice
  (`sportsHubTheme_v3`). Applied before first paint, so no flash
- **Inset grouped cards** — 22px corners, hairline borders, soft
  shadows, SF type scale, tabular scores, ambient color wash behind
  the glass
- **Live cards** get a red-tinted ring; pinned teams keep their gold
  ring; any score that changes under the live poller flashes green
- **Bottom sheets** with grabbers for player stats, golfer scorecards
  and the news reader; glass back/follow buttons on team pages
- **Ad-free** — the DraftKings sportsbook pill is gone (neutral odds
  info stays), and V2's gambling-ad news filtering is unchanged
- **New icon** — a glass score bug on an indigo gradient, generated at
  runtime for the iOS touch icon exactly like V2 did
- **Gamecast tracker stage** — field/court/diamond/rink/pitch
  trackers with glass HUD chips and play-in-action animation: a
  ball/puck travels the shot or play arc (pass, run, kick, shot on
  goal, save, corner) each time the 6-second live poller lands a
  new play, with action pills (PASS +12, GOAL!, 3-PT MAKE) and an
  animated win-probability bar
- **iPhone Duo / foldable layout** — closed (under 700px) is the
  one-column phone design; unfolded (700px and up) fills the whole
  screen: full-width glass header and league rail, a wrapping toolbar,
  and a two-column score/news/standings grid (three columns at
  1100px+), with an open game drawer spanning the full width so
  trackers stay readable. Team pages and sheets widen to match
- Springy press states, visible focus rings, and
  `prefers-reduced-motion` / `prefers-reduced-transparency` support

## What's carried over from V2 (everything)

All 12 leagues (CFB, CBB, NFL, EPL, UCL, F1, Golf PGA + DP World,
NHL, NBA, MLB, College Baseball, IPL) plus My Teams and Live; scores / standings / news
with date navigation and All / Live / Final filters; pinned favorites
and the reorderable league rail (same `localStorage` keys as V2, so
pins carry over if both are ever served from the same origin); full-screen team pages (scores,
news, standings, stats, roster, depth chart); player stat sheets and
golfer scorecards; playoff brackets and Top 25 filtering; field /
court / diamond / rink / pitch trackers; box-score drawers with plays,
players, highlights and recaps; in-app news reader; watch links;
Reddit game/post-game thread pills that resolve to the actual thread
(see below); search; pull to refresh; 30-second background refresh
and the 6-second surgical live poller; installable PWA with an
offline app shell (live data is never cached).

## How it's built

Deliberately conservative under the hood, so nothing V2 does can
regress:

- `app.js` is V2's engine with small, reviewable changes: the new
  icon generator, the ad-free sportsbook removal, an additive V3
  chrome block at the end (appearance, header, score flash), and the
  Reddit thread resolver. The rest is byte-identical to V2.
- **Reddit threads resolve to the actual thread.** Pills start as a
  precise Reddit operator search
  (`title:"Game Thread" title:"Clemson" title:"South Carolina"`),
  then resolve in the background via the Arctic Shift archive
  (Reddit blocks unauthenticated API reads): the subreddit's posts
  around tip-off are matched locally on flair/title format, both
  team names, and posting time, and only a confident match replaces
  the search link (orange-tinted pill). Pinned/live cards resolve
  immediately, others when scrolled into view.
- `styles.css` is V2's stylesheet intact, with the V3 design layer
  appended. Every class V2 renders keeps its layout; the layer
  re-skins it. (A future cleanup can delete the overridden V2 rules
  once V3 is the daily driver.)
- `index.html` keeps every element ID the engine expects; only the
  chrome around them changed. `sw.js` caches only the V3 shell and
  only ever deletes V3 caches.

Data sources are unchanged: ESPN's public site API for scores,
standings, rosters and stats; per-league RSS through the existing
Cloudflare Worker (`sportshub-news.sprinkle1996.workers.dev`) merged
with ESPN news; the Arctic Shift Reddit archive for thread
resolution; outbound watch / Reddit / YouTube links. No keys, no
build step, no ads.

## Before every push

Run the smoke check — it catches splice accidents (deleted helpers,
missing element IDs, mismatched cache-bust versions) before they
reach a phone:

```sh
python3 smoke_check.py .
```

## Running locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploying

Push to `main` on any static host — GitHub Pages works out of the box
(Settings → Pages → Deploy from branch → `main` / root). When you
change `app.js` or `styles.css`, bump the `?v=` query in `index.html`
so returning visitors pick up the new file immediately.
