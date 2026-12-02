# My Portfolio

Live: **https://nathanielr87.github.io/portfolio/**

A field-archive style personal site. Pure HTML/CSS/JS — no build tools, no dependencies.

## What's here

| File | What it's for |
|------|---------------|
| `index.html` | Homepage: hero, builds, experience, research, photos, about, contact. |
| `styles.css` | Shared styling for every page. |
| `script.js` | Homepage interactions: scroll-spy nav, demo viewer, Song of the Day. |
| `songs.js` | Playlist data for Song of the Day. |
| `careeros-demo.html` | CareerOS interactive demo (opens inside the homepage and standalone). |
| `vr-classroom.html` | Classroom ML's VR classroom, copied from that repo (opens inside the homepage). |
| `mainPagePhotos/airroom-*.jpg` | AirRoomAR screenshots, copied from that repo. |
| `mainPagePhotos/classroom-*.png` | ML visuals: `dashboard` + `grid` are frames from your demo video; `boxplot` is pipeline output. |
| `snapshots.html` + `snapshots.css` | Snapshots page: satellite map + photo library. |
| `snapshots-data.js` | All photo/film entries (newest first). |
| `snapshots/` | Every photo and film scan on the page. |
| `mainPagePhotos/` | Portrait, project art, LifeLight poster + PDF. |
| `Certificate/` | Certificate PDFs linked from About. |
| `add-photos.html` | Private helper for adding photos (unlinked from the site). See below. |

## Adding photos to Snapshots

Open `add-photos.html` in your browser.

1. **Choose photos** (JPG/PNG). iPhone shots get GPS + date read automatically from EXIF. Film scans have no GPS — that's expected.
2. **Fill in** caption, date, place name (existing places auto-suggest), and type: Photo or Film.
3. **Place the pin**: select a photo, click **Click map to set pin**, then click the map. To move an old photo's pin, open *Existing photos*, search it, hit **Edit pin**.
4. Click **Download snapshots-data.js** and replace the old file with it.
5. **Move the new image files into the `snapshots/` folder** (names are listed on the page) — the page can't copy them for you.

Notes: convert HEIC to JPEG first (Preview → File → Export). Only stills are shown on the page, so add photos, not videos.

## Preview it locally

Double-click `index.html`, or serve the folder so paths behave like production:

```bash
cd portfolio
python3 -m http.server 8000
```

Then visit **http://localhost:8000**.

## Publish

Push the `main` branch — GitHub Pages serves it automatically.
