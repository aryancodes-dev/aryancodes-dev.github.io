# Portfolio v8 FIX — what was wrong and what changed

**Date:** 1 Dec 2026 · **Base:** Portfolio v7 · **Live site:** https://aryancodes-dev.github.io/

## The problem in one line

A visitor (a recruiter, a client, anyone judging a developer) could see, on the live
portfolio: no navigation at all on a phone, numbers that contradicted each other on
the same site, links that went to repos that do not exist, live projects shown as
"upcoming", a white box covering content while scrolling, and a certificates page
that admitted files were missing. Every one of those costs trust. v8 fixes all of them.

## Errors fixed

### 1. Mobile navigation was invisible
- **Was:** `style.css` had `.nav-links{display:none}` under 760px and no menu at all.
  On a phone there was no way to move between pages.
- **Now:** the links wrap to a second row under the logo on phones — always visible,
  always tappable. Nothing is ever `display:none` on mobile.

### 2. Counts contradicted each other
- **Was:** index said "15+ projects" and "50+ hackathons & quizzes"; the projects page
  said "Five core projects", "40+ hackathons & quizzes" and "50+ Unstop applications".
- **Now:** one honest set, identical in `index.html`, `projects.html`,
  `certificates.html`, `llms.txt`, `sitemap.xml` and the JSON-LD:
  **35 certificates · 25+ projects · 16 live sites**. The hackathon/Unstop numbers
  are removed entirely — no invented number anywhere.
- **How the numbers were counted:** 7 core project cards + 20 more live project cards
  = 27 built projects (headline "25+"); 16 of them have a working Live Site button
  (counted one by one); 35 certificate files in `certificates/` after removing
  1 duplicate, 4 badges and 4 wallet passes from the count.

### 3. Dead links (404)
- **Was:** GitHub buttons for GHOSTLINE, C9 SKY CLUTCH and EditPop. All three repos
  return 404 (checked 1 Dec 2026 — EditPop re-checked the same day, still 404).
- **Now:** no link at all for those three. They are listed only as
  "In progress — repo not yet public — no link yet". A link appears only once the
  repo is actually live.

### 4. Stale "Upcoming"
- **Was:** AI Campus OS and AI Coding Mentor listed as "Upcoming · 1 / 2" although
  both are live since 1 Dec 2026; own-backend sat under "uploading soon" although
  its repo is live and its Render service is live.
- **Now:** AI Campus OS and AI Coding Mentor are core projects with Live Site +
  GitHub links; own-backend is a live project card (GitHub + live Render API).
  Only **AI WhatsApp Shop OS** stays under "Coming next" — no repo, no link.

### 5. Missing new projects (12 added)
All verified live on 1 Dec 2026 with a real page load (not guessed from the repo name):
AI Coding Mentor, AI Campus OS, FormSaathi AI, ScamLens-Chakra, ScamLens,
ApplyRight, FormReady, LifeAdmin, FindIt, OneClickFix, FixMyScreen, Mochi
(simple-ai-chatbot). Every one has a Live Site button that opens and a GitHub link.
No live URL in v8 was added without being opened and checked first.

### 6. White-box glitch (from the video)
- **Was:** a white "Frequently asked questions" card on the home page and a white
  "More apps & tools by Aryan Kumar Shah" box on the projects page, covering content
  and staying stuck while scrolling.
- **Now:** the FAQ section on the home page (4 questions, matching the JSON-LD
  FAQPage) and the "More apps & tools by Aryan Kumar Shah" list on the projects page
  use the site's own dark panel styling (same background/border/text as the other
  cards), sit in normal flow before the footer, and are never white and never
  `position:fixed`/`sticky`. White appears only on buttons, as before.

### 7. Certificates page
- Removed all three "file not in the folder yet — no file to link" admissions
  (Oracle AI Database 100% card, Problem Solving Basic, Google Skills badges).
- Removed the duplicate Problem Solving Intermediate file from the "all files" list.
- Wallet-pass JPGs and badge PNGs are labelled as what they are and are **not**
  counted as certificates. Honest count: **35 certificates**; the folder holds
  43 files (35 certificates + 4 badges + 4 wallet passes).
- The "Download all certificates ↓" button downloaded nothing — renamed to
  "See all certificate files ↓", which is what it actually does (scrolls to the list).

### 8. Favicon
- **Was:** no `favicon.ico` in the zip; pages linked the JPG photo as the icon.
- **Now:** a real `favicon.ico` (made from the photo, 16/32/48/64 px) is in the zip,
  linked as `<link rel="icon" href="favicon.ico">` on all 3 pages, plus
  `apple-touch-icon`.

### 9. SEO files
- `robots.txt`, `sitemap.xml` (3 URLs, `lastmod` 2026-12-01, validated as XML) and
  `llms.txt` are included, updated to 1 Dec 2026, with the new projects list and
  the corrected counts. "Last Updated: 28 Nov 2026" changed to "1 Dec 2026" everywhere.

### 10. Kept unchanged
- `.reveal` visible-by-default + 1.5s fallback (pages can never go blank), scroll-margin
  for the fixed nav, 390px mobile layout, restrained Google/Microsoft-grade dark design,
  hero title exactly "Aspiring Software Developer", all existing working links.

## Verification done before delivery (1 Dec 2026)
- Script-checked: every internal href/src in the 3 HTML files exists in this zip or in
  the already-live `certificates/` folder; no banned phrase remains ("50+", "Five
  projects", "file not in the folder", "uploading soon", "28 Nov 2026", dead repo links);
  counts identical across all files; no white section background; no `display:none` nav.
- `sitemap.xml` parsed as valid XML.
- All 3 HTML files parsed with balanced tags (no unclosed/stray elements).
- Every new live site opened with a real page load and confirmed (see README for the list).
- Links NOT verified / not linked: GHOSTLINE, C9 SKY CLUTCH, EditPop (all 404),
  AI WhatsApp Shop OS (no repo — 404 confirmed earlier, not linked).

## How to upload (phone)
Replace ONLY the files in this zip on GitHub (`aryancodes-dev.github.io`, branch `main`).
Do NOT re-upload `certificates/` (159 MB, already live) or `aryan-kumar-shah.jpg`.
Full steps are in README.md. After uploading, hard-refresh on the phone to beat the cache.
