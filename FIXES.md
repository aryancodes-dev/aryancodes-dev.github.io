# Portfolio v8.1 FIX — what was wrong and what changed

**Date:** 2 Dec 2026 · **Base:** Portfolio v8 (live since 2 Dec 2026) · **Live site:** https://aryancodes-dev.github.io/

## The problem in one line

On Aryan's phone the site looked ugly: text sat hard on the left edge with no free
space, the nav was cramped, and while scrolling fast text looked faint, overlapping
and half-visible. And 9 projects that really are live were shown as GitHub-only —
most visibly MyWorkProof, which had no Live Site button at all. A visitor who sees
a live project with no live link, or a phone page that looks broken, trusts the
developer less. v8.1 fixes all of it.

## 1. Missing Live Site buttons — 9 added (all verified 2 Dec 2026)

Every URL below was opened with a real page load on 2 Dec 2026 and did not 404.

| Project | Live Site URL added | Where added |
|:--|:--|:--|
| MyWorkProof | https://aryancodes-dev.github.io/myworkproof/ | index.html core card + projects.html core card |
| CampusDesk | https://aryancodes-dev.github.io/campusdesk/ | index.html core card + projects.html core card |
| ContextHop | https://aryancodes-dev.github.io/contexthop/ | index.html core card + projects.html core card (PyPI button kept) |
| Pathfinder | https://aryancodes-dev.github.io/pathfinder/ | projects.html more-card |
| StudySOS | https://aryancodes-dev.github.io/studysos/ | projects.html more-card |
| Tic-Tac-Toe with AI | https://aryancodes-dev.github.io/tic-tac-toe-ai/ | projects.html more-card |
| Autocorrect | https://aryancodes-dev.github.io/autocorrect-tool/ | projects.html more-card |
| Translator | https://aryancodes-dev.github.io/translator-app/ | projects.html more-card |
| Spam Email Classifier | https://aryancodes-dev.github.io/spam-email-classifier/ | projects.html more-card |

The 6 more-cards above also got the green "Live" badge, matching the other live
more-cards. ContextHop keeps its PyPI button — the Live Site button was added
in front of it, nothing was removed.

**Deliberately NOT changed:** ReviseLens (no live site — Devpost + GitHub only,
kept as is) and own-backend (a backend API, not a website — GitHub + "Live API"
Render link kept as is; its "Live API" button is NOT counted as a Live Site).

## 2. Live-sites count — now 25, counted, not guessed

**Counting method:** count the buttons whose visible text is exactly "Live Site"
in `projects.html`. That is the one place that lists every project.

- v8 had **16** such buttons.
- v8.1 adds **9** (3 core cards + 6 more-cards) = **25**.
- own-backend's button says "Live API", not "Live Site", so it is not counted —
  same rule as v8, so the count stays comparable.
- Verified by script after the edit: `grep -c '>Live Site<' projects.html` = **25**.

The number **25** is now identical in: index.html hero stats (`data-target="25"`,
visible "25"), index.html meta description, og:description, Person JSON-LD
("25 of them live sites"), FAQPage JSON-LD answer, the FAQ answer on the page,
projects.html og:description, projects.html hack-strip (`data-target="25"`),
`llms.txt`, and this README. Certificates stays **35** and projects stays
**25+ projects** — the card count did not change, so neither number was invented.

## 3. Mobile: left-edge spacing (the main complaint)

- **Was:** `.wrap` padding was 24px on desktop but only 18px at <=390px — on
  Aryan's phone the text sat hard on the left edge and looked half-hidden.
- **Now:** `.wrap` padding is `0 22px` for ALL screens <=760px, and 22px at
  <=390px too. Hero, sections, nav and cards all have clear breathing room on
  the left and right on phone.

## 4. Mobile: clean two-row header

- **Was:** v8 wrapped the nav links to a second row, but logo and links were
  both flush left, small text, no separation, and the dark background only
  appeared after scrolling — it looked like floating text.
- **Now:** logo on its own row; links on a second row spread evenly across the
  full width (`justify-content: space-between`), font-size 0.95rem, each link
  min-height 44px. The header ALWAYS has the blurred dark background + bottom
  border on mobile, not only after scrolling. `header` / `.page-head`
  padding-top is 132px at <=760px to match the taller two-row nav, so the hero
  never sits under the nav and never has a huge empty gap. `scroll-margin-top`
  is 140px on mobile for the same reason.

## 5. Mobile: scroll ghosting killed

The cause of the faint / overlapping / half-visible text while scrolling fast:

- **Was:** `.reveal` started at opacity 0 + translateY(22px) with a 0.7s
  transition and stagger delays, and the counters animated 0 → 35 over 1.4s.
  On a phone, while scrolling fast, sections were still half-faded and the
  stats showed half-counted numbers (17+, 12+…).
- **Now, on screens <=760px AND on coarse pointers (touch devices):**
  - CSS: `.reveal` is `opacity:1 !important; transform:none !important;
    transition:none !important` — fully visible at once, no fade, no slide.
  - JS (`app.js`): the reveal observer is skipped and `revealAll()` runs
    immediately; `animateCount()` jumps straight to the final value.
  - Blob drift, photo float and project-card background-shift animations are
    disabled on mobile (`animation:none`).
  - Desktop is untouched — animations still run there.

## 6. Mobile: project cards and buttons

- `.proj-card` padding is 24px 20px on phones.
- `.proj-links` is full width; Live Site + GitHub buttons are `flex:1`,
  min-height 48px, centred — equal size, easy to tap, never cramped on the right.
- `.mini-btn` min-height is 44px on phones.

## 7. Mobile: hero

- `h1` is about 2.15rem at <=760px (v8's 2.6rem minimum was too big and cramped).
- Lead paragraph is full width; hero buttons are min-height 48px.

## 8. Arrangement: FAQ moved after Contact

- **Was (index.html):** hero → About → Skills → Projects → FAQ → Contact.
  The FAQ questions and the Contact rows visually ran into each other.
- **Now:** hero → About → Skills → Projects → **Contact → FAQ** → footer,
  with a divider line (`border-top`) above the FAQ section.
- The 4 FAQ questions and answers are unchanged in fact; the FAQPage JSON-LD
  still matches them. One wording fix that the move made necessary: the contact
  FAQ answer said "in the Contact section below" — it now says "above".

## 9. Favicon — unchanged, and it IS Aryan's photo

- `favicon.ico` in this zip is byte-for-byte the v8 file (18,894 bytes,
  md5 `2ef79b761fd8cbd99932e0e534b4685e`), made from `aryan-kumar-shah.jpg`.
  It is linked on all 3 pages (`<link rel="icon" href="favicon.ico">`).
- It is already live on GitHub — upload it only if it is not there yet.
- The `</>` logo favicon belongs to AI Coding Mentor only, never to the portfolio.

## What v8 already fixed (kept in v8.1)

Mobile nav never hidden; honest counts (35 certificates / 25+ projects);
dead GHOSTLINE / C9 SKY CLUTCH / EditPop links removed (listed with no link);
AI Campus OS + AI Coding Mentor live; 12 projects added; white FAQ /
"More apps" boxes dark and in normal flow; certificates missing-file notes removed, duplicate removed; real photo favicon; SEO files updated.

## Verification done before delivery (2 Dec 2026)

- All 9 new Live Site URLs opened with `browser.open` and loaded (no 404).
- `grep -c '>Live Site<' projects.html` = **25**; index.html = 7 (4 old + 3 new).
- "25 live sites" is identical in index.html, projects.html, llms.txt, JSON-LD
  and README; the old live-sites number is gone everywhere in the zip.
- Mobile CSS rules present in style.css: `.wrap` 22px at <=760px and <=390px;
  `.reveal` disabled at <=760px and for coarse pointers; nav two-row with
  44px targets and always-on dark background; hero h1 2.15rem at <=760px;
  `.proj-links` full width with 48px buttons.
- `app.js` passes `node --check`; small/coarse screens skip the reveal observer
  and set counters to their final values immediately.
- FAQ comes after Contact in index.html (Contact at line ~274, FAQ at ~309);
  4 FAQ questions, JSON-LD matches.
- favicon.ico md5/size unchanged from v8.
- All 3 HTML files parsed with balanced tags (no unclosed/stray elements).
- No banned phrase remains in the site pages (old hackathon numbers, missing-file
  notes, stale coming-soon wording, dead repo links). ReviseLens still has no Live Site button; own-backend still
  has "Live API", not "Live Site".

## How to upload (phone)

Replace ONLY the files in this zip on GitHub (`aryancodes-dev.github.io`, branch
`main`). Do NOT re-upload `certificates/` (159 MB, already live) or
`aryan-kumar-shah.jpg`. Full steps are in README.md. After uploading,
hard-refresh on the phone to beat the cache.
