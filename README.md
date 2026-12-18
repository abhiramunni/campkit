# CampKit — One Night Under Canvas

A winter camping planner that works like a basecamp map. Follow five numbered
waypoints down a dashed trail — **01 Plan, 02 Pack, 03 Pitch, 04 Eat,
05 Stay safe** — and CampKit turns "four of us, two nights, 8°C" into a tent
size, a sleeping-bag rating, litres of water, kilos of kit, a tick-off packing
list, a campsite score, a scaled shopping list and a go / no-go check.

**Live:** https://abhiramunni.github.io/campkit/

Free, no signup, no backend. Everything is saved only in your browser's
local storage, so the plan is still there when you open it at the campsite.

## Features

- **01 Plan** — people (1–12), nights (1–7), coldest night temperature
  (−5 to 30 °C) and travel style (car camp / bike / trek-in). Outputs, each
  with its working shown:
  - tent size by the *people + 1 berth* rule (the spare berth holds bags and boots)
  - sleeping-bag comfort rating = night temperature − 5 °C safety margin
  - water at 3 litres per person per night
  - food weight at ~0.8 kg per person per night
  - total kit weight (shared gear + personal gear + food + water) and per-person split
  - a plain-words verdict, mirrored in the hero card
- **02 Pack** — 25-item weighted gear checklist in five groups
  (Shelter / Sleep / Kitchen / Clothes / Safety), each item with its weight in
  grams. Progress ring, packed weight vs list weight, "still to pack" filter,
  add your own gear with a weight, delete custom items, untick everything.
- **03 Pitch** — campsite scorer: six criteria (flat ground, morning shade,
  water nearby, wind shelter, away from stream beds, morning sun) scored
  0–5 each into a /100 dial with a verdict and specific warnings for any
  criterion at 0–1. Plus a six-step "raise the tent" tick-off sequence.
- **04 Eat** — eight camp meals (Masala Maggi, Poha, Khichdi, camp pasta,
  oats, egg bhurji, rajma rice, soup & toastie). Servings scale automatically
  as *people × nights*; ingredients aggregate into one shopping list
  (one bag of onions, not three) with a copy button.
- **05 Stay safe** — four-item go / no-go checklist (weather, told someone,
  permits, fire rules), six leave-no-trace habits, a budget splitter
  (site fee / food / fuel / gear hire → total and per person in ₹), six field
  guides (tent condensation, campfire legality in India, food storage from
  animals, cold sleep system, rain plan, first-aid basics), copyable trip
  summary, remove-samples (your own gear survives) and two-tap erase-all.
- Cinematic intro (animated tent-and-flame logo, staggered title, progress
  bar, tap-to-skip, quick version on return visits, respects
  `prefers-reduced-motion`), ember particles over the hero photo, Ken Burns
  drift on both photos, reveal-on-scroll, and a three-step onboarding coach.
- Warm editorial design: ivory paper, espresso ink, bronze / amber /
  terracotta, deep forest-brown bands, Fraunces + Inter. Left trail-rail
  navigation on desktop, top chips on mobile.

## How to use

1. **Plan** — set people, nights, the coldest forecast temperature and how
   you're getting there. Read the verdict card at the top.
2. **Pack** — tick gear as it goes into the bag; add anything personal with
   its weight. Watch the ring and the kilos.
3. **Pitch** — at the site, walk the ground and score it honestly before
   unrolling the tent, then tick the six pitching steps.
4. **Eat** — pick meals, copy the shopping list, buy once.
5. **Stay safe** — run the go / no-go list before leaving, split the budget,
   and copy the trip summary into the group chat.

## Worked example (hand-checked)

Seed trip: **4 people, 2 nights, 8 °C, car camp.**

| Number | Working | Result |
| --- | --- | --- |
| Tent size | 4 people + 1 berth | **5-berth** |
| Sleeping-bag rating | 8 °C − 5 °C margin | **3 °C comfort** |
| Water | 3 L × 4 people × 2 nights | **24 litres** |
| Food weight | 0.8 kg × 4 × 2 | **6.4 kg** |
| Total kit | 18 kg shared + 6 kg × 4 personal + 6.4 kg food + 24 kg water | **72.4 kg** |
| Per person | 72.4 ÷ 4 | **18.1 kg each** |
| Servings | 4 people × 2 nights | **8 per picked meal** |
| Budget | ₹800 site + ₹2,400 food + ₹1,200 fuel + ₹0 hire | **₹4,400 total, ₹1,100 each** |

Packing list seed: 7 of 25 items pre-ticked (tent, footprint, sleeping bag,
mat, stove, head torch, first-aid kit) = 3,200 + 450 + 1,100 + 550 + 650 +
90 + 400 = **6.44 kg** of the **13.79 kg** list (28% ring).

Campsite seed scores 5 + 3 + 3 + 4 + 5 + 3 = 23 of 30 → **77/100**, "A good pitch".

Seed menu (Masala Maggi + Khichdi at 8 servings): instant noodles 560 g,
mixed vegetables 1.28 kg (aggregated across both meals), onion 240 g,
oil 80 ml, rice 480 g, dal 320 g, ghee 80 ml.

## Tech

- One self-contained `index.html` — no build step, no framework, no backend.
- Vanilla JavaScript; state persisted in `localStorage` (`campkit-v1`).
- Google Fonts (Fraunces + Inter); two AI-generated WebP photos
  (`campkit-hero.webp`, `campkit-flatlay.webp`) with graceful gradient
  fallbacks if they fail to load.
- Canvas ember particles, CSS animations, `IntersectionObserver` reveals —
  all guarded so the app runs anywhere, including headless test DOMs.
- `qa-test.js` — headless jsdom QA suite (100+ assertions) covering the
  hand-checked seed maths above, every interaction, escaping of user text,
  remove-samples and erase-all. Run with `node qa-test.js`.

## Privacy

Nothing leaves your device. There is no account, no analytics and no network
call except loading fonts and the two photos. "Erase everything" (two taps,
waypoint 05) deletes the saved plan from local storage; "Remove samples"
clears the seed ticks, meals and budget while keeping your own gear items
and plan settings.

Weights, ratings and quantities are planning estimates — always check the
forecast, local rules (especially around campfires and permits) and your own
gear before you go.

> Live and verified 18 Dec 2026: https://abhiramunni.github.io/campkit/
