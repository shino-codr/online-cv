# Tiago Esteves · Online CV

**Live site: [shino-codr.github.io/online-cv](https://shino-codr.github.io/online-cv/)**

My CV as a one-page website, in English and Portuguese. I'm a Frontend Engineer in Porto, currently working on
payments and subscriptions at OLX Group. This repo is the source of the site, built with the same stack
I use every day.

## Stack

- **React 19** + **TypeScript** (strict mode)
- **Tailwind CSS v4**, with colours, fonts and sizes defined as theme values
- **react-i18next** for the English / Portuguese versions
- **Vite** for development and builds
- **GitHub Actions** deploying to **GitHub Pages** on every push to `main`

## Features

- **Two languages:** an EN/PT switch in the nav. The site picks the visitor's last choice, then their browser
  language, then English, and updates the tab title and `<html lang>` to match.
- **Typed content:** every translation key and the shape of the CV data are checked by TypeScript, so a missing
  field or a mistyped key fails the build instead of showing a blank on the page.
- **Content separate from layout:** all text lives in two JSON files, so updating the CV never means touching
  components.
- **Responsive:** built mobile-first, with a sticky nav that highlights the current section, collapsible
  experience cards and a floating "Go to the top" button.
- **Accessible:** semantic HTML, labelled navigation, visible focus styles, and smooth scrolling that respects
  the reduced-motion setting.

## Running locally

Requires [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (needed by Vite 7).

```bash
npm install
npm run dev        # http://localhost:5173/online-cv/
```

| Script              | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Starts the dev server with instant reload     |
| `npm run typecheck` | Type-checks the code and translation files    |
| `npm run build`     | Type-checks, then builds the site into `dist/` |
| `npm run preview`   | Serves the built site locally                 |

## Project structure

```
src/
├── components/      One component per section (Hero, Impact, Experience, BeyondWork…)
├── locales/
│   ├── en.json      All English text
│   └── pt.json      All Portuguese text
├── data/cv.ts       Details that are the same in both languages (name, email, links)
├── lib/             Small helpers: shared class names, asset URLs, bold-text rendering
├── types.ts         Shapes of the CV content
├── i18n.ts          Language setup and detection
└── index.css        Tailwind theme: colours, fonts and sizes
public/              Photo and the downloadable PDF
```

## Updating the content

- **Text** (summary, experience, skills, hobbies…): edit `src/locales/en.json` and `src/locales/pt.json`.
  Keep both files in step, with the same keys and the same number of items, then run `npm run typecheck`.
- **Contact details and links:** edit `src/data/cv.ts`.
- **Photo or PDF:** replace the files in `public/`, keeping the same names.
- **Colours and fonts:** change the values in the `@theme` block of `src/index.css`. Each one becomes a Tailwind
  class, for example `--color-accent` → `bg-accent` / `text-accent`.

## Deploying

The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.
One-time setup: in the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.

If the repo is renamed, update `base` in `vite.config.ts` to match the new name.

## How this was built

I built this site with [Claude Code](https://claude.com/claude-code) as a pair programmer, the same way I work
day to day. I set the direction and made the calls: the design reference, the content, the stack (React,
TypeScript, Tailwind, react-i18next), the layout choices, and what to add or cut along the way. I also tested it
in the browser and reported the bugs I found, such as a section disappearing after switching language. I wrote the
code with AI assistance and reviewed all of it; Claude Code also drafted the Portuguese translation, which I then
refined.
