# Portfolio content baseline — 2026-09-28

The portfolio is a React/Next-compatible static site built with Vinext. Project data in `constants/portfolio.ts` supplies `app/page.tsx`, `components/portfolio/ProjectLibrary.tsx`, and statically generated `app/projects/[slug]/page.tsx` pages.

## Content evidence

User supplied: full-stack developer on all projects; WBCA progressed from developer to manager to current consulting. Exact dates, individual feature ownership, team sizes and business metrics were not provided, so they are omitted.

Product and architecture copy summarizes the saved `docs/project-knowledge/product-and-client.md` and `architecture.md` in the attached WBCA API/portal, DRVN API/panel, StreamHub workspace, WLCW events API/web, and Juan-De-Fuca repositories. StreamHub applications are grouped as one product; the WBCA backend copy inside WLCW is not presented as a separate project. Juan de Fuca retains the user's stated role while explicitly describing the inspected repository as frontend-only.

Scope: portfolio content adaptation, not a new full repository audit. Existing project analysis notes were reviewed; production functionality and historical ownership of specific features were not independently verified. No client records or credentials are included in portfolio copy.

## Verification and maintenance

TypeScript checked with `npx tsc --noEmit --incremental false`. The local `/projects` request returned HTTP 200. Build/publication use the existing Sites workflow and static `dist/client` output. Read this index and verify source freshness before changing project claims. Keep factual product capabilities distinct from personal contributions.
