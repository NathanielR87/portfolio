# My Portfolio

Live: **https://nathanielr87.github.io/portfolio/**

A field-archive style single-page portfolio. Pure HTML/CSS/JS — no build tools, no dependencies.

## Files

| File | What it's for |
|------|---------------|
| `index.html` | All page content. Edit text directly. |
| `styles.css` | Shared styling: frosted nav, dark hero bands, demo viewer, serif/mono type. |
| `script.js` | Scroll-spy nav, demo/poster viewer, Song of the Day. |
| `songs.js` | Playlist data for Song of the Day (shared with the old Vibe Check). |
| `careeros-demo.html` | CareerOS interactive demo — opens inside the portfolio's viewer and standalone. |
| `snapshots.html` | Photo journal page, linked from the Field notes section. |
| `mainPagePhotos/` | Portrait, project art, LifeLight poster + PDF. |
| `Certificate/` | Certificate PDFs linked from About. |

## Make it yours

- Text lives in `index.html` — hero, builds, roles, papers, about, contact.
- Builds are editorial rows (thumbnail + text). The CareerOS row's **Try the demo** button opens any page in the on-page viewer via `data-demo="some-page.html"`; image buttons use `data-poster="image.jpg"`.
- Song of the Day picks deterministically from `window.SONGS` by date and embeds Spotify's player.
- To refresh songs, re-export the playlist and regenerate `songs.js` (same format: `{id, title}`).

## Preview it locally

Double-click `index.html`, or serve it so relative paths behave like production:

```bash
cd portfolio
python3 -m http.server 8000
```

Then visit **http://localhost:8000**.

## Publish on GitHub Pages (free)

1. Create a repo (e.g. `your-username.github.io`, or any name like `portfolio`).
2. Upload these files (drag-and-drop in the GitHub web UI works, or git push).
3. On GitHub: **Settings → Pages → Deploy from a branch**, pick `main` and `/(root)`, then **Save**.
4. Wait ~1 minute — your site is live. Put that URL on your resume.

## Adding photos to Snapshots

Open `add-photos.html` in your browser (keep it unlinked — it's your private helper).

1. **Choose photos** (JPG/PNG). iPhone shots get GPS + date read automatically from EXIF. Film scans have no GPS — that's expected.
2. **Fill in** caption, date, place name (existing places auto-suggest), and type: Photo or Film.
3. **Place the pin**: select a photo, click **Click map to set pin**, then click the map. To move an old photo's pin, open *Existing photos*, search it, hit **Edit pin**.
4. Click **Download snapshots-data.js** and replace the old file with it.
5. **Move the new image files into the `snapshots/` folder** (names are listed on the page) — the page can't copy them for you.

Notes: convert HEIC to JPEG first (Preview → File → Export). Videos are no longer shown on the page, so only add stills.

## Notes

- Light page with a black hero and black Experience/Contact bands; honors `prefers-reduced-motion`.
- Fully responsive; nav links collapse to a Contact button on phones.
