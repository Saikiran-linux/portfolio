# Sai Kiran — portfolio

A portfolio about building AI around people, not just around code and browsers.
Plain HTML, CSS and JavaScript: no build step, no dependencies. Served by GitHub Pages from `main`.

## Layout

Three tabs:

- **Essays** (the landing tab) opens on *A future with AI*. The list on the right switches
  between that essay and the five essays on the parts of the system. A thin line above each
  essay shows the five parts in order, ending at "You", and marks the part being read.
- **Projects** lists built work, planned work and open experiments. Each row names the essays
  it lays groundwork for.
- **About** has the background, the learning path and the toolkit.

The design is a white page, one ink and hairline rules. Essays are set in Newsreader, everything
else in Geist. The one accent colour (blue) marks the open essay and "You".

Every view has a link: `#essays/<id>`, `#projects`, `#projects/<id>` (scrolls to that project
and highlights it), and `#about`.

## Files

- `index.html`: all content.
- `styles.css`: colours and fonts are in `:root` at the top.
- `main.js`: tabs and essay switching. No animation beyond a short fade when switching.
- `favicon.svg`

## Run locally

```bash
python -m http.server 4173
```

Then open <http://localhost:4173>.

## Edit content

- **Essays:** each is an `<article class="essay" id="essay-<id>">`, with a matching
  `<a class="pick" id="pick-<id>">` in the list. Set the dial with `style="--p:NN"` (0–100) and
  update the word next to it, in both places.
- **Projects:** add an `<li class="row" id="proj-<id>">` to the right group. Essays link to it as
  `#projects/<id>`, and its "For" line links back to the essays.
