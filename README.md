# Sai Kiran — portfolio

A portfolio about building AI around people, not just around code and browsers.
Plain HTML, CSS and JavaScript: no build step, no dependencies. Served by GitHub Pages from `main`.

## Layout

One long page with a sticky list of sections on the left (shown on wide screens):

- **About**: portrait, name, a two-sentence intro and links.
- **Writing**: the essays, each with a painting. Each essay has its own page in `essays/`.
- **Questions**: *How do you build AI for humans?* set as a highlight, then the numbered questions
  inside it. Each question has its own page in `questions/` that explains it in detail.
- **Projects**: built work and work under way, as cards. Ideas not started yet belong in the essays and questions. Each card opens the project's own page in `projects/`.
- **Bio**: the background, the learning path and the toolkit.
- **Contact**: email, GitHub and X.

The design is a warm paper page (`#f8f2ee`), black ink and one terracotta accent (`#c34109`).
Headings are set in Instrument Serif, everything else in Hanken Grotesk.

Links from the old tabbed layout still work: `#essays/<id>` and `#projects/<id>` open the matching
essay or project page (`#projects/environments` opens the beyond-screens question).

## Files

- `index.html`: the main page.
- `essays/future.html`, `essays/context.html`: one page per essay.
- `questions/<id>.html`: one page per question (llms-enough, beyond-llms, context-loading,
  beyond-screens).
- `projects/<id>.html`: one page per project (interaction-model, gpt2,
  self-discovering, autopilot, fyj).
- `images/`: the portrait, and a painting for each essay and question (`art-<id>.webp`, plus a
  `-thumb` for the lists). The paintings are public-domain works found on Unsplash, credited under
  each one on its page.
- `styles.css`: colours and fonts are in `:root` at the top.
- `main.js`: side navigation and the old-link redirects.
- `favicon.svg`

## Publishing changes to CSS or JS

GitHub Pages lets browsers reuse a downloaded file for 10 minutes. Every page therefore links
`styles.css?v=…` and `main.js?v=…`. After editing either file, change its `?v=` value in all pages
(any new value works, e.g. the date), so visitors get the new file with the new HTML instead of
an old cached copy.

## Run locally

```bash
python -m http.server 4173
```

Then open <http://localhost:4173>.

## Edit content

- **Photo:** `images/portrait.webp` (480×480, the picture from the Notion page). Replace the file to
  change it; keep it square.
- **Dates:** essays and questions show the date they went on the site, as
  `<time datetime="2026-12-03">Dec 3, 2026</time>`, on the home page and on their own page.
- **Essays:** copy an essay page in `essays/`, then add an `<article class="post">` for it under
  Writing in `index.html`, and add it to `PAGES` in `main.js` if it needs an old-style link.
- **Questions:** copy a page in `questions/`, change its number in the meta line (`Question 02`),
  title and text, and add an `<li class="ask">` linking to it at the end of `<ol class="asks">` in
  `index.html` with its upload date in `<p class="ask__date">`. The list numbers itself. Point each page's "Next question" link at the one after it.
- **Projects:** copy a page in `projects/`, add an `<article class="card" id="proj-<id>">` linking to it
  in the order you want in `index.html`, and add it to `PAGES` in `main.js` if it needs an old-style
  `#projects/<id>` link. Each page has the same parts: meta line, title, lede, links, facts, then
  sections: what it is, how it works, problems and how they were solved, result, where it stands.
