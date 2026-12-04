# Sai Kiran — portfolio

A portfolio about building AI around people, not just around code and browsers.
Plain HTML, CSS and JavaScript: no build step, no dependencies. Served by GitHub Pages from `main`.

## Layout

Three tabs:

- **Essays** (the landing tab) opens on *A future with AI*; the list on the right switches to *Removing context loading from AI–human interfaces* and any essays added later.
- **Projects** starts with the parts of the system (real-time, memory, verification, interaction), then built work, planned work and open experiments. Each part lists its foundations, and each project links back to the parts it serves.
- **About** has the background, the learning path and the toolkit.

The design is a white page, one ink and hairline rules. Essays are set in Newsreader, everything
else in Geist. The one accent colour (blue) marks the open essay.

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
- **Projects:** add an `<li class="row" id="proj-<id>">` to the right group; it can be linked as
  `#projects/<id>`. The system parts list their foundations, and other projects' "For" lines link
  back to the parts. Old links like `#essays/memory` now open the matching part under Projects.
