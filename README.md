# Tetra

Organic chemistry, one bond at a time. A free study game: 13 chapters, eight kinds of games, a daily quiz and a streak drawn as a growing polymer.

Plain HTML, CSS and JavaScript. No build step, no account, no tracking. Progress is saved in the browser.

## Put it online with GitHub Pages

1. Settings, then Pages.
2. Source: "Deploy from a branch", branch `main`, folder `/ (root)`.

## Change the content

- `js/content-a.js` and `js/content-b.js`: cards, questions, pairs, rankings and calculations. In a multiple-choice question the first option is the right one.
- `js/course.js`: the lessons.
- `js/brand.js`: the name and the logo. `icon.svg`, `index.html` and this file repeat them.
- `js/labels.js`: the names printed under the structures.
- `js/mistakes.js`: the Mistakes page.
- `js/badges.js`: the game badges and the chapter seal.
- `js/figures.js`: the structures (generated file).
- `js/store.js`: saved progress. An online leaderboard would plug in here.

Font: Atkinson Hyperlegible Next, SIL Open Font License (see `fonts/LICENSE.txt`).

Not an official EPFL site.

## After a change

Run `python3 bump.py`, then commit. It stamps the files so that visitors get the new version straight away.
