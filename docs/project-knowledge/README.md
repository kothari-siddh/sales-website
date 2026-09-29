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
