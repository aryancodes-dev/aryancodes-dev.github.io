<div align="center">

# 🌐 Aryan Kumar Shah — Portfolio Website

### Aspiring Software Developer · BCA · MAKAUT (PITM, Kolkata)

[![Live Site](https://img.shields.io/badge/Live-aryancodes--dev.github.io-0B1220?style=for-the-badge)](https://aryancodes-dev.github.io/)
[![GitHub](https://img.shields.io/badge/GitHub-aryancodes--dev-181717?style=for-the-badge&logo=github)](https://github.com/aryancodes-dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Aryan_Kumar_Shah-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/aryan-kumar-shah-933222443)
[![Version](https://img.shields.io/badge/Version-v8.2_FIXED-3fb97c?style=for-the-badge)](https://aryancodes-dev.github.io/)
[![Updated](https://img.shields.io/badge/Updated-2_Dec_2026-6e8bff?style=for-the-badge)](https://aryancodes-dev.github.io/)

**Live site:** https://aryancodes-dev.github.io/

</div>

---

## ✨ What it is

My personal portfolio website — short, fast, and beautiful. The home page is short on purpose: hero, about, skills, my 7 core projects, stats, contact, FAQ. Everything else lives on its own page, one tap away.

| Page | What is on it |
|:---|:---|
| `index.html` | Hero with my real photo, About, Skills, 7 core projects (AI Coding Mentor first — ★ Flagship), stats (35 certificates · 25+ projects · 25 live sites), Contact with internship CTA, dark FAQ |
| `certificates.html` | **35 certificates** — every certificate file stored in `certificates/`, tap to open / download |
| `projects.html` | 7 core projects + 20 more projects + in-progress work (no dead links) + coming next |
| `style.css` | The one shared stylesheet for all 3 pages |
| `app.js` | The one shared script — nav, progress bar, counters, scroll reveal, certificate filters |
| `favicon.ico` | **My photo as the favicon — see the note below** |
| `llms.txt` | AI-readable summary of the portfolio, updated 2 Dec 2026 |
| `aryan-kumar-shah.jpg` | My real photo — **already on GitHub, NOT in this zip** |
| `certificates/` | **43 real files (159 MB) — already on GitHub, NOT in this zip** |

---

## 🆕 What v8.2 FIXED (2 Dec 2026)

Full list in [`FIXES.md`](FIXES.md). Short version: certificates count is now exactly **35** (no "+") everywhere; AI Coding Mentor is first with a ★ Flagship badge and its real 8 paths; every core project description is rewritten problem-first; the career objective is now a specific internship objective; skills show honest levels (Project-tested / Intermediate / Learning — no percentages); Contact has an "Available for internships" box with an email button; 320px phones get their own layout rules. No screenshots were faked and no certificate verification links were invented — the Live Site button IS the demo.

## 🖼️ Favicon — please read this

**Portfolio favicon = your photo, it IS in this zip — upload `favicon.ico` if you have not already.**

The `favicon.ico` in this zip is made from your photo (`aryan-kumar-shah.jpg`), the same file as v8, unchanged. It is the small photo icon that shows in the browser tab for your portfolio.

The `</>` logo favicon is for AI Coding Mentor only, not for the portfolio. Do not use it here.

---

## 🛠️ What v8.1 FIXED (2 Dec 2026)

Every fix is listed in full in [`FIXES.md`](FIXES.md). The short version:

| # | Error | Fix |
|:--|:---|:---|
| 1 | **MyWorkProof had no Live Site button** — it was GitHub-only, but its live site loads | Live Site button added on home + projects page |
| 2 | **8 more projects were GitHub-only but are live** — CampusDesk, ContextHop, Pathfinder, StudySOS, Tic-Tac-Toe with AI, Autocorrect, Translator, Spam Email Classifier | Live Site button added for all 8, on every page the card appears. Every URL was opened and checked on 2 Dec 2026 |
| 3 | **Live-sites number was wrong** — it said 16, but 9 more sites are live | Counted again from the projects page: **25 live sites**. The number is now 25 everywhere |
| 4 | **Phone: text hard on the left edge, no free space** | Page padding on phones is now 22px on both sides, at every phone size |
| 5 | **Phone: nav cramped, logo + links flush left** | Clean two-row mobile header: logo on its own row, links spread evenly on the second row, 44px tap targets, always with the dark blurred background |
| 6 | **Phone: text looked faint / overlapping / half-visible while scrolling fast** | On phones the fade/slide reveal and the counting numbers are switched OFF — text is fully visible at once. Desktop keeps the animations |
| 7 | **Phone: project buttons cramped on the right** | Live Site + GitHub buttons are now full-width, equal size, 48px tall on phones |
| 8 | **Phone: hero heading too big and cramped** | Hero heading is now about 2.15rem on phones, lead text full width, buttons 48px tall |
| 9 | **FAQ and Contact ran into each other** | Page order is now hero → About → Skills → Projects → Contact → FAQ → footer, with a divider line above FAQ |

What did **not** change: ReviseLens stays Devpost + GitHub only (no live site). own-backend stays GitHub + Live API (it is a backend, not a website). The favicon is unchanged — still your photo.

---

## 📱 How to upload by hand on your phone

**Replace ONLY these files on GitHub. Do NOT re-upload the `certificates/` folder — it is already live.**

| Step | What to do |
|:--|:---|
| 1 | Download `portfolio-v8-1-fixed-2026-12-02.zip` on your phone and unzip it |
| 2 | Open GitHub in your browser → repo **`aryancodes-dev.github.io`** → branch **`main`** |
| 3 | For each file in the zip, open the same file in the repo → tap the **pencil (Edit)** → **delete all old text → paste the new file's full text** → Commit |
| 4 | For the **new/changed** file (`favicon.ico` — only if you have not uploaded it already, and `llms.txt`) use **Add file → Upload files** |
| 5 | **Do NOT touch** `aryan-kumar-shah.jpg` or the `certificates/` folder — they are already live and unchanged |
| 6 | Wait 1–2 minutes for GitHub Pages to rebuild |
| 7 | Check on your phone: open https://aryancodes-dev.github.io/ → **hard refresh** (browser menu → reload, or clear cache) so you see the new version, not the cached old one |

### ✅ Check after uploading

- [ ] Phone: text has clear space on the left and right — nothing touches the edge
- [ ] Phone: nav shows your name on the top row, links spread out on the second row
- [ ] Phone: scroll fast — no text looks faint, overlapping or half-visible
- [ ] Home: stats say **35 certificates · 25+ projects · 25 live sites** (no "+" after 35)
- [ ] Home: AI Coding Mentor is the FIRST project card, with a ★ Flagship project badge
- [ ] Home: Contact has an "Available for internships" box with an email button
- [ ] Home: skill chips have a small coloured dot and a legend line above them
- [ ] Home: Contact comes before FAQ, with a line between them
- [ ] Projects: MyWorkProof, CampusDesk, ContextHop, Pathfinder, StudySOS, Tic-Tac-Toe, Autocorrect, Translator, Spam Email Classifier all have Live Site buttons that open
- [ ] Projects: GHOSTLINE / C9 SKY CLUTCH / EditPop have **no** link — only "Repo not yet public"
- [ ] Certificates: no card says a file is missing
- [ ] Favicon in the browser tab is your photo
- [ ] https://aryancodes-dev.github.io/sitemap.xml opens as XML

---

## 🏆 Certificates — the accurate list

| Certificate | Score / Date |
|:---|:---:|
| Oracle Agentic AI Foundations Associate (1Z0-1157-26) | **98%** · 20 Nov 2026 |
| Oracle AI Database Foundations Associate (1Z0-1195-26) | **100%** · 24 Nov 2026 |
| freeCodeCamp Python Certification | **94%** (47/50) · 11 Nov 2026 |
| Microsoft Foundational C# | **76/80** · 9 Nov 2026 |
| Harvard CS50P — Introduction to Programming with Python | Certificate earned · 2026 |
| OpenAI Academy — Build with AI: Codex Pathway | 100% / 100% / 90% · 22 Nov 2026 |
| AWS — Introduction to Generative AI: Art of the Possible | Completed · 18 Nov 2026 |

Plus 20 HackerRank, 3 Kaggle, 2 Claude Academy, Be10x, 2 QuizOff and 2 Forage certificates — **35 in total**, all with their files on the certificates page.

---

## 🚀 Features

| Feature | Details |
|:---|:---|
| **Short home page** | Hero, About, Skills, 7 core projects, stats, Contact, FAQ — nothing else |
| **Certificates page** | Top certificates with scores, HackerRank group, Kaggle, AI & Cloud, QuizOff, Forage — every card links to its own file in `certificates/` |
| **Projects page** | 7 core + 20 more projects + in-progress (no dead links) + 1 coming next |
| **Animated counters** | 35 certificates, 25+ projects, 25 live sites, 2 reels / day (desktop only — on phones the final numbers show at once) |
| **Certificate filters** | All / Oracle / HackerRank / AI & Cloud / Learning |
| **Beautiful animations** | Aurora background, drifting blobs, grid, scroll reveal, hover lift, gradient lines — restrained, Google / Microsoft-grade style |
| **Blank-page bug fixed** | Content is visible by default; JavaScript only hides it and reveals it on scroll, with a 1.5-second fallback that forces everything visible — a JavaScript failure can never leave a blank page |
| **Fixed-nav fix** | `scroll-margin-top` on every section, so the fixed nav never covers a heading or a chip |
| **Mobile nav fixed (v8.1)** | Two-row header on phones, 44px tap targets, always with the dark blurred background |
| **Mobile + desktop** | 22px side padding on phones, multi-column grids on desktop, no horizontal overflow |
| **Light and fast** | Only 3 HTML + 1 CSS + 1 JS files, shared by every page |

---

## 📄 License & credit

Made by **Aryan Kumar Shah** — Aspiring Software Developer, BCA student at PITM (MAKAUT), Kolkata.

- GitHub: https://github.com/aryancodes-dev
- LinkedIn: https://www.linkedin.com/in/aryan-kumar-shah-933222443
- YouTube: https://www.youtube.com/@aryancodes_dev
- Email: aryankumarshah05@gmail.com

*Last updated: 2 Dec 2026 · Portfolio v8.1 FIX*
