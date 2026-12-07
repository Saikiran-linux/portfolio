# Sai Kiran — portfolio

A portfolio about building AI around people, not just around code and browsers.
Plain HTML, CSS and JavaScript: no build step, no dependencies. Served by GitHub Pages from `main`.

## Layout

One long page with a sticky list of sections on the left (shown on wide screens):

- **About**: portrait, name, a two-sentence intro and links.
- **Writing**: the essays, each with an illustration. Each essay has its own page in `essays/`.
- **Questions**: the two questions under everything.
- **Projects**: built work and work coming next, as cards. Each card opens the project's own page in `projects/`.
- **Bio**: the background, the learning path and the toolkit.
- **Contact**: email, GitHub and X.

The design is a warm paper page (`#f8f2ee`), black ink and one terracotta accent (`#c34109`).
Headings are set in Instrument Serif, everything else in Hanken Grotesk. "Read aloud" buttons use
the browser's built-in speech, and are hidden where it isn't available.

Links from the old tabbed layout still work: `#essays/<id>` and `#projects/<id>` open the matching
essay or project page.

## Files

- `index.html`: the main page.
- `essays/future.html`, `essays/context.html`: one page per essay.
- `projects/<id>.html`: one page per project (fyj, autopilot, self-discovering, environments,
  company-brain).
- `images/`: the essay illustrations (SVG).
- `styles.css`: colours and fonts are in `:root` at the top.
- `main.js`: side navigation, Read aloud, and the old-link redirects.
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

- **Photo:** replace `<div class="portrait" aria-hidden="true">SK</div>` in `index.html` with
  `<img class="portrait" src="images/photo.jpg" alt="Sai Kiran">` and add the photo.
- **Essays:** copy an essay page in `essays/`, then add an `<article class="post">` for it under
  Writing in `index.html`, and add it to `PAGES` in `main.js` if it needs an old-style link.
- **Projects:** copy a page in `projects/`, add an `<article class="card" id="proj-<id>">` linking to it
  under the right group in `index.html`, and add it to `PAGES` in `main.js` if it needs an old-style
  `#projects/<id>` link. Each page has the same parts: meta line, title, lede, links, facts, then
  sections.
