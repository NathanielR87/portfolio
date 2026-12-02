# Portfolio

My personal portfolio site: **https://nathanielr87.github.io/portfolio/**

A single-page site in plain HTML, CSS and JavaScript, with no build
tools and no dependencies, hosted on GitHub Pages.

## Features

- Light and dark themes that follow the visitor's system setting, with
  a toggle that remembers their choice
- Typewriter tagline, project filters and scroll animations
- **Song of the Day**: a song from my "Vibe Check" Spotify playlist,
  played with Spotify's own embedded player, so no login or API key is
  needed
- Responsive on phones, and respects "reduce motion" settings

## Files

| File | What it's for |
|------|---------------|
| `index.html` | All page content |
| `styles.css` | Colors, layout, and the light/dark themes |
| `script.js` | Theme toggle, typewriter, filters, animations |
| `songs.js` | Song list exported from the playlist |

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.
