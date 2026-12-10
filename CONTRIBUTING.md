# Contributing

This is a personal site, so "contributing" mostly means me, future me, and any coding agent working in this repo.

## Run it

```sh
npm install
npm run dev       # local site at http://localhost:4321
npm run verify    # formatting, privacy check and build, same as CI
```

## Workflow

- Branch from `main` with the pattern `sk/<short-name>`, for example `sk/home-page`.
- Open a draft PR. CI runs formatting, the privacy check and the build on every PR.
- Run `npm run verify` before every push.
- Commits are signed. Never bypass signing.

## Privacy rules

This repo is public, and so is its history. Anything pushed can be found later even after it's deleted.

- No email addresses, phone numbers or home address, anywhere. The contact form is the only way to reach me.
- Photos are exported without location data. The privacy check fails on any photo with GPS data.
- Work content stays at the level of my public resume. Nothing about how an employer's internal systems work beyond that.
- New case study text arrives in its own PR, reviewed before merge.

## Code conventions

- Astro components, plain CSS and Markdown content. No UI framework unless a page truly needs one.
- Colors, spacing and radii come from the variables in `src/styles/global.css`.
- No code comments. Names and small components should carry the meaning.
- Keep the page budgets: fast first load, Lighthouse 95+ on mobile, and under 10 KB of JavaScript.

## Content

Case studies live in `src/content/work/` as Markdown files. Each file's frontmatter holds its cards, facts, decisions and wrap-up questions, and the page renders however many there are.
