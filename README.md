# Sai Kiran — portfolio

A single-page portfolio. Plain HTML, CSS and JavaScript: no build step, no dependencies.

The hero is a working attitude indicator. Move the pointer and the horizon banks and pitches,
settling on a slightly underdamped spring, the way the AI-GP autopilot's drone does.

## Files

- `index.html` — all content. Projects, toolkit and links live here.
- `styles.css` — design tokens at the top (instrument sky, ground, amber; one typeface, Archivo,
  with width doing the hierarchy).
- `main.js` — the attitude indicator. Respects `prefers-reduced-motion` and pauses off-screen.
- `favicon.svg`

## Run locally

```bash
python -m http.server 4173
```

Then open <http://localhost:4173>.

## Edit content

- **Add a featured project:** copy an `<article class="project">` block in `index.html`. The
  `<ol class="signal">` list is the project's data flow, drawn as a chain.
- **Add a smaller project:** copy an `<li>` in the "Also built" list.
- **Colours and type:** change the custom properties at the top of `styles.css`.
