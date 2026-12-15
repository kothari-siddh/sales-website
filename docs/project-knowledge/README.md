# Portfolio content baseline — 2026-09-28

The portfolio is a React/Next-compatible static site built with Vinext. Project data in `constants/portfolio.ts` supplies `app/page.tsx`, `components/portfolio/ProjectLibrary.tsx`, and statically generated `app/projects/[slug]/page.tsx` pages.

## Content evidence

User supplied: full-stack developer on all projects; WBCA progressed from developer to manager to current consulting. Exact dates, individual feature ownership, team sizes and business metrics were not provided, so they are omitted.

Product and architecture copy summarizes the saved `docs/project-knowledge/product-and-client.md` and `architecture.md` in the attached WBCA API/portal, DRVN API/panel, StreamHub workspace, WLCW events API/web, and Juan-De-Fuca repositories. StreamHub applications are grouped as one product; the WBCA backend copy inside WLCW is not presented as a separate project. Juan de Fuca retains the user's stated role while explicitly describing the inspected repository as frontend-only.

Scope: portfolio content adaptation, not a new full repository audit. Existing project analysis notes were reviewed; production functionality and historical ownership of specific features were not independently verified. No client records or credentials are included in portfolio copy.

## Role and integration update — 2026-09-28

User-authored career progression is authoritative for the portfolio:

- WBCA: Backend Developer → Full-stack Developer → client communication and requirement gathering → Manager → Consultant.
- DRVN: Full-stack Developer → client communication and requirement gathering → Manager.
- StreamHub: Backend Developer → Full-stack Developer → client communication and requirement gathering → Manager.
- WLCW: Full-stack Developer → Manager.
- Juan de Fuca: Website Developer.

`constants/portfolio.ts` now keeps technology stacks and database/data technologies on every project. `PROJECT_INTEGRATIONS` records evidence-backed external services by project, and `INTEGRATIONS` is derived from it so the general list always contains every unique project integration. The homepage intentionally features WBCA, DRVN, and StreamHub; the full collection remains on `/projects`.

Project case-study CTAs route to `/integrations/[slug]`, where only that project's tools are rendered and the heading follows “{Project} Tools & Integrations”. The general `/integrations` page keeps the complete cross-project view and uses four columns on large screens, reducing to three, two, and one as the viewport narrows.

The `/intelligence` page is the interview-focused skills profile. Its ratings and experience statements come directly from the user and are presented as self-assessments, not external certifications. Navigation places “My Intelligence” before “About me”.

The former “My Perspective” section was removed from the homepage at the user's request; the homepage now moves directly from featured projects to the closing contact call to action.

## Verification and maintenance

TypeScript checked with `npx tsc --noEmit --incremental false`. The local `/projects` request returned HTTP 200. Build/publication use the existing Sites workflow and static `dist/client` output. Read this index and verify source freshness before changing project claims. Keep factual product capabilities distinct from personal contributions.

## Recruiter-first layout and resume — 2026-11-02

User-supplied facts (authoritative): Full Stack Developer at Kevit.io for 2+ years; B.E. in Engineering, VVP Engineering College, Rajkot, 2025, CGPA 8.9; consultant after launch for WesternBCA and DRVN101 (a Washington, DC driving school); built a Shopify middleware for Zavo that syncs inventory and store data in real time (more Zavo details to follow); built an internal lead automation tool linking MS Teams, ClickUp and ClientJoy; hobbies are podcasts, movies and travel.

Source-verified corrections: Juan de Fuca's livestream links to StreamHub (poolstreamhub.com), not YouTube Live; WLCW uses AWS CloudWatch Logs (winston-cloudwatch); the WBCA contribution text now starts at Backend Developer, matching the journey. `INTEGRATIONS` keeps the first category seen for a shared tool.

Layout: sticky header with Resume and Contact me on every page; a `ContactBand` closes every content page; the homepage leads with photo, contact links and three highlights. The photo lives in `public/images/` (portrait and avatar crops). The one-page resume source is `resume/resume.html` (exported to `public/Siddh-Kothari-Resume.pdf` with headless Chrome) and `resume/Siddh-Kothari-Resume.tex` for Overleaf; keep both in step.

## Original resume links restored — 2026-11-02

Source: the user's Overleaf export `~/Downloads/Resume_v2.pdf`. Added phone, HackerRank, LeetCode, live links (westernbca.org, staff.drvn101.com, Zavo on LinkedIn), Sync Internship (Aug–Oct 2023), Kevit.io from 2023, certificates and achievements with their Drive/HackerRank/Udemy links, and Zavo's stack (NestJS, Shopify API, MongoDB, webhooks). `github.com/S-I-D-D-H` from that resume returned 404 on 2026-11-02, so `github.com/kothari-siddh` is used everywhere. The B.E. degree Drive file returned 401 (not public).

Project images and live links (2026-11-02): screenshots live in `public/images/projects/` and are set via each project's `image` field (empty → placeholder). User-supplied live links: StreamHub → https://wolfpackservices.ca/pages/livestream (StreamHub viewer embedded on Wolfpack Services); Juan de Fuca → https://juandefucacup.com/cup. WBCA's screenshot is the Members Portal sign-in (https://members.westernbca.org/login; homepage shot kept as wbca-site.jpg); DRVN's comes from its live site (DRVN shows the public sign-in screen only).

## User-authored profile update — 2026-12-04
The user supplied the full biography: Full Stack AI Developer and Technical Consultant at Kevit.io, 2+ years, AI POCs through market-ready applications, backend/database design, MySQL/MongoDB with TypeORM/Mongoose, NestJS and Spring Boot, React, and post-launch consulting. This is authoritative personal experience, not a new claim about a specific project's stack. Homepage and About use the same biography. Portrait remains reserved without an image.

## User corrections — 2026-12-15
The user specified Spring Boot for the WBCA portfolio stack and asked to remove Node.js/NestJS references from that project display. The WBCA case study, card, and resume sources now use Spring Boot. The user also removed the WBCA live-site link, added Docker to WBCA tools, renamed the YouTube integration to YouTube APIs, and requested SMTP email under every listed project. These are user-provided portfolio claims; the attached WBCA API snapshot still documents a NestJS service and should not be treated as proof of the current Spring Boot stack.
