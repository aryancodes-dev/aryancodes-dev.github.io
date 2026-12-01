<div align="center">

# 🌐 Aryan Kumar Shah — Portfolio Website

### Aspiring Software Developer · BCA · MAKAUT (PITM, Kolkata)

[![Live Site](https://img.shields.io/badge/Live-aryancodes--dev.github.io-0B1220?style=for-the-badge)](https://aryancodes-dev.github.io/)
[![GitHub](https://img.shields.io/badge/GitHub-aryancodes--dev-181717?style=for-the-badge&logo=github)](https://github.com/aryancodes-dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Aryan_Kumar_Shah-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/aryan-kumar-shah-933222443)
[![Version](https://img.shields.io/badge/Version-v8_FIXED-3fb97c?style=for-the-badge)](https://aryancodes-dev.github.io/)
[![Updated](https://img.shields.io/badge/Updated-1_Dec_2026-6e8bff?style=for-the-badge)](https://aryancodes-dev.github.io/)

**Live site:** https://aryancodes-dev.github.io/

</div>

---

## ✨ What it is

My personal portfolio website — short, fast, and beautiful. The home page is short on purpose: hero, about, skills, my 7 core projects, stats, FAQ, and contact. Everything else lives on its own page, one tap away.

| Page | What is on it |
|:---|:---|
| `index.html` | Hero with my real photo, About, Skills, 7 core projects, stats (35 certificates · 25+ projects · 16 live sites), dark FAQ, Contact |
| `certificates.html` | **35 certificates** — every certificate file stored in `certificates/`, tap to open / download |
| `projects.html` | 7 core projects + 20 more live projects + in-progress work (no dead links) + coming next |
| `style.css` | The one shared stylesheet for all 3 pages |
| `app.js` | The one shared script — nav, progress bar, counters, scroll reveal, certificate filters |
| `favicon.ico` | Real favicon, made from my photo (new in v8) |
| `robots.txt` / `sitemap.xml` / `llms.txt` | SEO files, updated 1 Dec 2026 |
| `aryan-kumar-shah.jpg` | My real photo — **already on GitHub, NOT in this zip** |
| `certificates/` | **43 real files (159 MB) — already on GitHub, NOT in this zip** |

---

## 🛠️ What v8 FIXED (1 Dec 2026)

Every fix is listed in full in [`FIXES.md`](FIXES.md). The short version:

| # | Error | Fix |
|:--|:---|:---|
| 1 | **Mobile nav was invisible** — `.nav-links{display:none}` under 760px, no way to navigate on a phone | Nav links now wrap to a second row on phones — always visible, always tappable |
| 2 | **Counts contradicted each other** — 15+ vs 5 projects, 50+ vs 40+ hackathons | One honest set everywhere: **35 certificates · 25+ projects · 16 live sites**. Hackathon numbers removed completely |
| 3 | **Dead links** — GHOSTLINE, C9 SKY CLUTCH and EditPop linked to repos that do not exist (404) | Links removed. Listed only as "Repo not yet public — no link yet" |
| 4 | **Stale "Upcoming"** — AI Campus OS and AI Coding Mentor were live, still shown as upcoming | Both moved to live core projects with Live Site + GitHub links. own-backend moved out of "uploading soon" into live projects |
| 5 | **Missing new projects** — 12 live projects were not on the portfolio at all | Added: AI Coding Mentor, AI Campus OS, FormSaathi AI, ScamLens-Chakra, ScamLens, ApplyRight, FormReady, LifeAdmin, FindIt, OneClickFix, FixMyScreen, Mochi — every live site opened and checked 1 Dec 2026 |
| 6 | **White-box glitch** — white FAQ card and white "More apps & tools" box covering content and sticking while scrolling | FAQ and "More apps & tools" are now dark panels in normal flow, same styling as the rest of the site, never white, never fixed/sticky |
| 7 | **Certificates page admitted missing files** — "file not in the folder yet" on 3 cards; duplicate file listed twice; badges counted as certificates | All admissions removed; duplicate removed; badges and wallet passes labelled and **not** counted — honest count is **35 certificates** (43 files total: 35 + 4 badges + 4 wallet passes) |
| 8 | **No favicon** — v7 zip had no `favicon.ico`, index linked the JPG photo as the icon | Real `favicon.ico` included, linked on all 3 pages, plus `apple-touch-icon` |
| 9 | **SEO files missing/stale** | `robots.txt`, `sitemap.xml` (valid XML, lastmod 2026-12-01) and `llms.txt` included, updated to 1 Dec 2026 with the new projects and corrected counts |
| 10 | **"Download all certificates" button downloaded nothing** | Renamed to "See all certificate files ↓" — it scrolls to the full file list, which is what it actually does |

---

## 📱 How to upload by hand on your phone

**Replace ONLY these files on GitHub. Do NOT re-upload the `certificates/` folder — it is already live.**

| Step | What to do |
|:--|:---|
| 1 | Download `portfolio-v8-fixed-2026-12-01.zip` on your phone and unzip it |
| 2 | Open GitHub in your browser → repo **`aryancodes-dev.github.io`** → branch **`main`** |
| 3 | For each file in the zip, open the same file in the repo → tap the **pencil (Edit)** → **delete all old text → paste the new file's full text** → Commit |
| 4 | For the **new** files (`favicon.ico`, `robots.txt`, `sitemap.xml`, `llms.txt`, `FIXES.md`) use **Add file → Upload files** |
| 5 | **Do NOT touch** `aryan-kumar-shah.jpg` or the `certificates/` folder — they are already live and unchanged |
| 6 | Wait 1–2 minutes for GitHub Pages to rebuild |
| 7 | Check on your phone: open https://aryancodes-dev.github.io/ → **hard refresh** (browser menu → reload, or clear cache) so you see the new version, not the cached old one |

### ✅ Check after uploading

- [ ] Phone: nav links visible at the top (About, Skills, Certificates, Projects, Contact)
- [ ] Home: stats say **35+ certificates · 25+ projects · 16 live sites**
- [ ] Home: FAQ section is **dark**, not white
- [ ] Projects: AI Coding Mentor + AI Campus OS have Live Site buttons that open
- [ ] Projects: GHOSTLINE / C9 SKY CLUTCH / EditPop have **no** link — only "Repo not yet public"
- [ ] Certificates: no card says "file not in the folder"
- [ ] Favicon shows in the browser tab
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
| **Short home page** | Hero, About, Skills, 7 core projects, stats, FAQ, Contact — nothing else |
| **Certificates page** | Top certificates with scores, HackerRank group, Kaggle, AI & Cloud, QuizOff, Forage — every card links to its own file in `certificates/` |
| **Projects page** | 7 core + 20 more live projects + in-progress (no dead links) + 1 coming next |
| **Animated counters** | 35+ certificates, 25+ projects, 16 live sites, 2 reels / day |
| **Certificate filters** | All / Oracle / HackerRank / AI & Cloud / Learning |
| **Beautiful animations** | Aurora background, drifting blobs, grid, scroll reveal, hover lift, gradient lines — restrained, Google / Microsoft-grade style |
| **Blank-page bug fixed** | Content is visible by default; JavaScript only hides it and reveals it on scroll, with a 1.5-second fallback that forces everything visible — a JavaScript failure can never leave a blank page |
| **Fixed-nav fix** | `scroll-margin-top` on every section, so the fixed nav never covers a heading or a chip |
| **Mobile nav fixed (v8)** | Navigation is never hidden on phones — links wrap and stay tappable |
| **Mobile + desktop** | Single column on phones (390 px checked), multi-column grids on desktop, no horizontal overflow |
| **Light and fast** | Only 3 HTML + 1 CSS + 1 JS files, shared by every page |

---

## 📄 License & credit

Made by **Aryan Kumar Shah** — Aspiring Software Developer, BCA student at PITM (MAKAUT), Kolkata.

- GitHub: https://github.com/aryancodes-dev
- LinkedIn: https://www.linkedin.com/in/aryan-kumar-shah-933222443
- YouTube: https://www.youtube.com/@aryancodes_dev
- Email: aryankumarshah05@gmail.com

*Last updated: 1 Dec 2026 · Portfolio v8 FIX*
