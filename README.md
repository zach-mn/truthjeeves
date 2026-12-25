# TruthJeeves

A parody 1998-style question-answering site. Plain HTML/CSS/JS, no build step, hosted on GitHub Pages at truthjeeves.com.

## Files

| file | what it is |
|------|------------|
| `index.html` | homepage + results page (results are `?q=your+question`) |
| `halloffame.html`, `about.html` | Hall of Fame, About/disclaimer |
| `js/answers/*.js` | hand-written answers to specific questions. These win whenever a question matches. |
| `js/library.js` | matches a question to a hand-written answer |
| `js/scripts.js` | **mini-scripts**: whole answers with blanks, used when nothing in `answers/` matches. Add more here. |
| `js/parse.js` | works out the question type, subject, category and grammar. Word lists are at the top. |
| `js/phrases.js` | topic one-liners, ratings, sponsors, sidebar templates |
| `js/engine.js` | builds an answer from a question. The same question always gets the same answer. |
| `js/hall-of-fame.js` | your hand-picked favorite questions |
| `js/config.js` | logging URL |
| `js/app.js` | page behavior; `card.js` share images; `sound.js` modem noise; `log.js` logging; `common.js` header/footer |
| `img/butler.svg` | mascot: homepage and share card |
| `img/butler-head.svg` | just his head: answer page and browser tab icon |
| `img/old/butler-original.svg` | the first mascot, kept in case you want it back (see below) |
| `apps-script/` | Google Sheet logger + setup steps |

**Heads up:** answers are generated from the question text. If you edit `scripts.js`, `phrases.js` or `answers/`, links people already shared will show the *new* answer for the same question.

## Going back to the old mascot

The original is `img/old/butler-original.svg`. The page and share card sizes changed along with the art, so the
cleanest way back is to undo the whole commit named "Redraw the butler mascot": `git log --oneline -- img/butler.svg`
shows its id, then run `git revert <id>`.

## Preview locally

```
cd path/to/truthjeeves
python -m http.server 8765
```
Then open http://localhost:8765

## Deploy (GitHub Pages + Spaceship DNS)

1. Create a GitHub repo (for example `your-username/truthjeeves`) and push this folder to `main`.
2. In the repo: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**.
3. Custom domain: `truthjeeves.com` (the `CNAME` file already says this). Tick **Enforce HTTPS** once it becomes available (can take up to an hour).
4. At **Spaceship → Domain → DNS records**, delete any default/parking records for `@` and `www`, then add:

| type  | host | value |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| CNAME | www  | your-username.github.io |

5. Recommended: verify the domain at **GitHub → your profile Settings → Pages → Add a domain**. This stops anyone else from claiming it.
