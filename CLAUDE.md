# CLAUDE.md

Project guide for coding agents. Personal workflow rules come from my global CLAUDE.md; this file only adds what's specific to this repo.

## What this is

The source for sukykuye.com: a static Astro site with plain CSS and Markdown content, hosted on Cloudflare.

## Commands

- `npm run dev`: local dev server
- `npm run verify`: formatting, privacy check and build. Run it before every push.
- `npm run format`: fix formatting

## Rules

- Read `CONTRIBUTING.md` first. Its privacy rules are hard rules.
- This repo is public. Never write real case study content, employer details, email addresses, phone numbers or locations unless I've given you the exact text for that change.
- Keep placeholder text in brackets, like `[Metric]`, until I replace it.
- Use the variables in `src/styles/global.css` for colors, spacing and radii.
- Don't add a UI framework, analytics script or third-party embed without asking.
