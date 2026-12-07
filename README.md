# Sai Kiran — portfolio

A portfolio about building AI around people, not just around code and browsers.
Plain HTML, CSS and JavaScript: no build step, no dependencies. Served by GitHub Pages from `main`.

## Layout

One long page with a sticky list of sections on the left (shown on wide screens):

- **About**: portrait, name, a two-sentence intro and links.
- **Writing**: the essays, each with an illustration. Each essay has its own page in `essays/`.
- **Questions**: the two questions under everything.
- **System**: real-time, memory, verification and interaction, in the order information moves through them.
- **Projects**: built work and work coming next, as cards.
- **Bio**: the background, the learning path and the toolkit.
- **Contact**: email, GitHub and X.

The design is a warm paper page (`#f8f2ee`), black ink and one terracotta accent (`#c34109`).
Headings are set in Instrument Serif, everything else in Hanken Grotesk. "Read aloud" buttons use
the browser's built-in speech, and are hidden where it isn't available.

Links from the old tabbed layout still work: `#essays/<id>` opens the essay page, and
`#projects/<id>` scrolls to that project and highlights it.

## Files

- `index.html`: the main page.
- `essays/future.html`, `essays/context.html`: one page per essay.
- `images/`: the essay illustrations (SVG).
- `styles.css`: colours and fonts are in `:root` at the top.
- `main.js`: side navigation, Read aloud, and the old-link redirects.
- `favicon.svg`

## Run locally

```bash
python -m http.server 4173
```

Then open <http://localhost:4173>.

## Edit content

- **Photo:** replace `<div class="portrait" aria-hidden="true">SK</div>` in `index.html` with
  `<img class="portrait" src="images/photo.jpg" alt="Sai Kiran">` and add the photo.
- **Essays:** copy an essay page in `essays/`, then add an `<article class="post">` for it under
  Writing in `index.html`, and add it to `ESSAYS` in `main.js` if it needs an old-style link.
- **Projects:** add an `<article class="card" id="proj-<id>">` to the right group; it can be linked
  as `#projects/<id>`.
