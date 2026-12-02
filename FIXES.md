# Portfolio v8.2 FIX — what was wrong and what changed

**Date:** 2 Dec 2026 · **Base:** Portfolio v8.1 (built 2 Dec 2026) · **Live site:** https://aryancodes-dev.github.io/

## The problem in one line

An audit of the live portfolio found the numbers did not quite add up (the hero showed 35 with a "+" after it, while the FAQ said "35"), the strongest project was buried in the middle of the list, the AI Coding Mentor card listed only 5 paths while its own site advertises 8, the career objective was vague, skills had no honest levels, and there was no clear internship call to action. A recruiter notices each of those. v8.2 fixes all of them — with nothing invented.

## 1. Counts — 35 is now exact everywhere
- Hero stat showed 35 with a "+" suffix (data-target 35, data-suffix "+"); it is now plain "35" (data-suffix "") — 35 distinct certificates, so no "+" is honest. Verified: that string appears NOWHERE in this zip.
- "25+ projects" stays (27 built projects, so "+" is honest) and "25 live sites" stays (exactly 25 Live Site buttons on projects.html, 7 on index.html — unchanged, no Live Site URL was touched).

## 2. Flagship — AI Coding Mentor first
- AI Coding Mentor is now the FIRST core card on index.html and projects.html (the other 6 keep their relative order), with a restrained "★ Flagship project" badge reusing the existing badge styling. It is the biggest, most complete project on the portfolio — it should be seen first.

## 3. AI Coding Mentor card — 8 paths, not 5
- Was: "guided paths in Python, C, Java, JavaScript and DSA". Now, matching the live AI Coding Mentor site: "8 guided paths — Python, C, C++, Java, JavaScript, DSA, SQL and Web Development, 8 lessons each — level test, predict-the-output trainer, playground, mock tests and verified certificates. 740 practice questions. No API key needed, ever." (740 = 525 trainer + 200 mock + 15 level-test, from Aryan's own records, 1 Dec 2026.) Same text on index.html, projects.html and llms.txt.

## 4. Career objective — specific now
- Was: a vague ambition about "top product and technology companies". Now: "I am looking for a software developer internship where I build real web apps and AI tools — full-stack web development in Python and JavaScript, with clean code and shipped live sites. I want to learn how a real product team ships, and earn my place in it."

## 5. Internship CTA in Contact
- New highlighted box at the TOP of the Contact section: "Available for internships — Software Developer Intern" + button "Email me about an internship" → mailto:aryankumarshah05@gmail.com?subject=Internship%20opportunity%20—%20Aryan%20Kumar%20Shah. All existing contact rows unchanged.

## 6. Skill proficiency — honest levels, no percentages
- New legend under "Technologies I work with": "● Project-tested — used in a shipped project · ● Intermediate — coursework + practice · ● Learning — currently studying". Each skill chip has a small coloured dot (green = Project-tested, amber = Intermediate, grey = Learning).
- Project-tested: Python, Java, JavaScript, HTML5, CSS3, Responsive Design, Object-Oriented Programming, Git, GitHub, VS Code.
- Intermediate: C, Data Structures, Algorithms, Problem Solving, Linux.
- Learning: C++.
- Basis: Project-tested = used in a shipped project on this portfolio; Intermediate = BCA coursework + daily practice; Learning = currently studying. No percentages anywhere — no invented numbers.

## 7. Core project cards — rewritten problem-first (same 7 rewrites on index.html and projects.html)
- ContextHop: problem (AI hits its limit, lose an hour re-explaining) → Python CLI + Magic Prompt → HANDOFF.md. PyPI v0.1.0 (25 Oct 2026) — pip install contexthop.
- DryRun: C exams test paper-coding with no compiler → predict-the-output trainer — all 19 answers verified with gcc.
- CampusDesk: marks on paper get lost, ranking takes hours → pure-Java manager, ranked lists, search, class stats, CSV save/reload, no external libraries.
- NoticeBandhu: notices are long and confusing → parser to What / Last Date / Fees / Who Must Act in English, Bengali and Hindi, parent audio, WhatsApp-ready message.
- MyWorkProof: teachers suspect AI-pasted assignments → local-only watcher, timestamped snapshots, 1-page growth report.
- AI Coding Mentor: the 8-paths text from section 3.
- AI Campus OS: college life scattered across apps and PDFs → one calm place (notices, notes, study plan, PYQs, AI tutor, flashcards, quizzes, attendance), guest mode, no account.
- All chips, Live Site and GitHub buttons unchanged.

## 8. Reels stat — clarified, not changed
- Value stays "2 / day". Label is now "Daily reels on @aryancodes_dev" and a note under the stats (index.html) and in the projects page note says: "2 tricky-question reels every day — Instagram, YouTube, Facebook, X and Threads, @aryancodes_dev."

## 9. Certificates page — no change needed
- All 7 featured cards already show the issuing organisation and the date, and every date matches Aryan's records (Oracle Agentic AI 98% — 20 Nov 2026; Oracle AI Database 100% — 24 Nov 2026; freeCodeCamp Python 94% — 11 Nov 2026; Microsoft C# 76/80 — 9 Nov 2026; Harvard CS50P — 2026; OpenAI Codex — 22 Nov 2026; AWS Generative AI — 18 Nov 2026). Nothing was added and certificates.html is NOT in this zip.

## 10. 320px phones — own layout rules
- New `@media(max-width:360px)`: wrap padding 0 18px, hero h1 1.9rem, buttons full-width, nav links .9rem. (375px and 768px were already covered by the ≤760px rules — verified, not duplicated.)

## 11. Technical checks run (2 Dec 2026)
- `node --check app.js` passes. The shared app.js already guards nulls (year, nav, progress bar, glow, certificate filters) on pages that do not have those elements — no change needed, so app.js is NOT in this zip.
- Social links verified exact in the HTML: LinkedIn https://www.linkedin.com/in/aryan-kumar-shah-933222443, YouTube https://www.youtube.com/@aryancodes_dev, X https://x.com/aryancodes_dev, email mailto:aryankumarshah05@gmail.com.
- og:image stays https://aryancodes-dev.github.io/aryan-kumar-shah.jpg (already live in the repo, NOT in this zip).
- Grep for exposed personal info (home address, phone number, hometown, PIN code, birth date): NONE found in any file in this zip.
- Accessibility: lang="en", title, viewport on all pages; hero img has alt text; nav links are real `<a>` elements; FAQ uses `<details>`; no real gaps found, nothing added.
- No new heavy assets, no new external scripts. No Live Site URL changed.

## What was deliberately NOT done — and why
- **No screenshots added.** The audit asked for real screenshots of each project. Adding screenshots would mean new image files, a heavier page, and screenshots that go stale the moment a project changes. The Live Site button IS the demo — a recruiter opens the real, working app in one tap, which is stronger evidence than a picture of it.
- **No certificate verification links added.** None are verified. Inventing a verification URL would be exactly the kind of fake link that breaks trust — the certificates page already links every certificate to its real file on this site.
- **No skill percentages.** Percentages would be invented numbers. The dot levels above are honest and checkable against the projects on this page.

## How to upload (phone)
Replace ONLY the files in this zip on GitHub (`aryancodes-dev.github.io`, branch `main`). Do NOT re-upload `certificates/` or `aryan-kumar-shah.jpg`. Full steps are in README.md. After uploading, hard-refresh on the phone to beat the cache.

---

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

---

# v8.3 FIX — Mobile nav overflow (2 Dec 2026)

**The bug (from Aryan's phone screenshot, 2 Dec 08:09 IST):** on mobile the nav links sat in ONE row wider than the screen — "About" was cut off on the left edge and "Contact" ran off the right edge. Desktop was fine.

**Root cause found in the live style.css:** the v8.1 mobile rule said `.nav-links{flex-wrap:nowrap}` — all 5 links were forced into one row that is wider than any phone. The earlier v8 rule said `flex-wrap:wrap`, but the later v8.1 rule overrode it (later CSS wins).

**Fix (style.css only):**
- `.nav-links` on phones is now `flex-wrap:wrap; justify-content:flex-start; width:100%; max-width:100%; gap:6px 20px; font-size:.9rem` — links wrap to two rows, left-aligned, nothing cut off. Checked by width: at 390px the first row holds About + Skills + Certificates + Projects (299px of 346px available), Contact on the second row; at 320px the same, first row 269px of 284px. No overflow at 320 / 360 / 390px.
- Each link keeps `white-space:nowrap` (its own text never breaks) and min-height 44px.
- At ≤360px: font .85rem, gap 6px 14px.
- Page top padding raised 132px → 150px at ≤760px (scroll-margin 160px) because the two-row nav is taller — the hero can never sit under the nav.
- Nav keeps its blurred dark background + bottom border on mobile, so it always looks like a bar, never floating text.

**To upload:** replace ONLY `style.css` in repo `aryancodes-dev.github.io`, branch `main`, then hard-refresh on your phone. Nothing else changed in v8.3 — v8.2's index.html / projects.html / llms.txt are already live.
