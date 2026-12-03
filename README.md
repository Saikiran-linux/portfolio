# Sai Kiran — portfolio

A single-page portfolio about building AI around people, not just around code and browsers.
Plain HTML, CSS and JavaScript: no build step, no dependencies. Served by GitHub Pages from `main`.

The page reads in the order the thinking goes: essays first, then the projects that test them,
then open experiments, then the background behind it all.

The hero shows a person (the red dot) with three rings of context around them: personal, city and
world. The dot follows the pointer, and each ring follows the dot on a softer spring, so the
context trails along without being carried.

## Files

- `index.html`: all content.
- `styles.css`: tokens at the top. Paper, ink, one red for the person; Archivo throughout.
- `main.js`: the orbit hero. Respects `prefers-reduced-motion` and pauses off-screen.
- `favicon.svg`

## Run locally

```bash
python -m http.server 4173
```

Then open <http://localhost:4173>.

## Edit content

- **Essays and projects** are `<article class="entry">` blocks. Each has an `id`, and the
  "Tested by" and "Answers" lines link essays and projects to each other by those ids.
- **Progress dials:** set `style="--p:NN"` on the `.dial` to how far along something is (0–100),
  and update the word next to it.
- **Hero signals:** the labels on each ring are in the `RINGS` list at the top of `main.js`.
