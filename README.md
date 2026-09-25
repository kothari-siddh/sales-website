# Full-stack AI developer portfolio

A multi-page React + TypeScript portfolio with static content. Uses the bundled Vinext/Next-compatible router and Vite. There is no application backend, database, contact submission, or authentication workflow in the portfolio.

## Development

```sh
npm install
npm run dev
npm run build
```

## Organization

- `app/`: route entry points and global styles
- `components/portfolio/`: reusable layout, project, and presentation components
- `constants/portfolio.ts`: profile, navigation, copy, services, categories, and project records
- `public/`: static assets

## Personalize

Replace bracketed content in `constants/portfolio.ts`. Contact links remain non-interactive until real values are supplied. Replace the portrait and project visual placeholders with actual assets when available.

WBCA is the only confirmed project. Its category, role, technologies, timeline, outcomes, and journey deliberately remain placeholders. No client names, achievements, metrics, or testimonials are fabricated.

To add a project, add a record to `PROJECTS` with a unique `slug`, a category from `CATEGORIES`, and its own `journey` entries. Its page and library entry are created from that record. The general developer role does not overwrite the role in an individual project.

The category buttons deliberately show an empty state for categories without projects. Add your actual projects rather than sample fictional work.

## Static output

`npm run build` pre-renders the routes into `dist/client/`, including `projects/wbca.html`. Deploy this directory with a static host that supports clean URLs and serves the generated `.rsc` assets. No runtime Worker is required.

## Current publication status

A private Sites project was registered, but publishing was not completed because the installed Sites workflow scripts became unavailable during development. The project identity is preserved in `.openai/hosting.json` for resuming publication without creating another Site.

## Photo and hobbies

Place your portrait in `public/images/profile.jpg` and set `PROFILE.photo` to `/images/profile.jpg` in `constants/portfolio.ts`. Update `PROFILE.photoAlt` and `COPY.about.portraitCaption`. The About page reserves a portrait area until a photo is supplied. This is a static asset, not a visitor upload form.

Edit the `HOBBIES` array in the same constants file to add or remove interests. Update `COPY.about.hobbiesIntro` with your introduction.
