# My Portfolio

A clean, minimal, single-page personal portfolio. Pure HTML/CSS/JS — no build tools, no dependencies to install.

## Files

| File | What it's for |
|------|---------------|
| `index.html` | All page content. This is where you edit your text. |
| `styles.css` | Colors, layout, and the light/dark themes. |
| `script.js` | The interactive bits (theme toggle, typewriter, filters, animations). |
| `profile.jpg` | *(optional)* Drop a photo here named exactly `profile.jpg`. |

## Make it yours

Open `index.html` and look for comments that start with `<!-- EDIT: ... -->`. Each one tells you what to change:

- **Your name, title, and bio** — near the top (`hero` and `about` sections).
- **The rotating tagline words** — edit the `phrases` array in `script.js`.
- **Skills** — change the labels and the `data-level="90"` number (0–100 controls the bar fill).
- **Projects** — duplicate a `<article class="project">` block for each project. Set `data-category` to `work`, `personal`, or `volunteer` so the filter buttons work.
- **Experience** — duplicate a `<li class="timeline__item">` for each role.
- **Contact links** — replace the email, LinkedIn, and GitHub URLs.
- **Your photo** — save an image as `profile.jpg` next to `index.html`. Until you do, a placeholder shows automatically.
- **Vibe Check songs** — see the section below.

## Vibe Check (the Spotify feature)

Visitors get a random song from your playlists, played right on the page with the official Spotify player.

**Why no login or API key?** A free static site can't safely store Spotify credentials, so instead you curate the songs and the page embeds Spotify's own player. No keys, nothing to break, and it works forever.

**To add your own songs**, open `script.js` and find the `VIBES` list near the top. For each song:

1. In Spotify, click the `···` next to a song → **Share → Copy Song Link**.
2. You'll get a link like `https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b?si=...`
3. Copy the code between `/track/` and the `?` — here that's `0VjIjW4GlUZAMYd2vXMi3b`.
4. Add a line under the mood you want:
   ```js
   { id: "0VjIjW4GlUZAMYd2vXMi3b", title: "Song Name — Artist" },
   ```


## Preview it locally

Just **double-click `index.html`** — it opens in your browser. That's it.

If you prefer a local server (recommended so paths behave exactly like they will online):

```bash
cd portfolio
python3 -m http.server 8000
```

Then visit **http://localhost:8000** in your browser.

## Publish it on GitHub Pages (free)

1. Create a new repository on GitHub, e.g. `your-username.github.io` (this special name makes it your main site) or any name like `portfolio`.
2. Upload these files to the repo (drag-and-drop in the GitHub web UI works, or use git):

   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Add portfolio site"
   git branch -M main
   git remote add origin https://github.com/your-username/your-repo.git
   git push -u origin main
   ```

3. On GitHub, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**, pick the **main** branch and the **/(root)** folder, then **Save**.
5. Wait ~1 minute. Your site will be live at:
   - `https://your-username.github.io/` (if the repo is named `your-username.github.io`), or
   - `https://your-username.github.io/your-repo/` (for any other repo name).

Put that URL on your resume. 🎉

## Tips

- Every visitor gets the color scheme that matches their system, and can flip light/dark with the button in the top-right — their choice is remembered.
- The site is fully responsive and works on phones.
- It respects "reduce motion" accessibility settings.
