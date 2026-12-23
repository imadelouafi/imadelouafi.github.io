# Portfolio – Imad El Ouafi

Graphic Designer & Video Editor · Azrou, Morocco · English / Français

## Files
- `index.html` – page structure and the interface text in English
- `style.css` – design (colors and fonts at the top, in `:root`)
- `script.js` – **all the content** at the top of the file:
  - `PROJECTS` – the 8 projects and their pages (text in `en` and `fr`)
  - `POSTERS` – the "More posters" section
  - `VIDEOS` / `MAIN_REEL` – videos
  - `LOGOS`, `GUIDES`, `CLIENTS`
  - `I18N` – French translation of the interface
- `assets/covers/` project covers (4:3, 1410×1057)
- `assets/work/` posters · `assets/video/` videos + cover image (same name)
- `assets/logos/`, `assets/guides/`, `assets/me/`

## Add a poster to "More posters"
1. Export it as JPG (about 1600 px tall) into `assets/work/`
2. In `script.js` → `POSTERS`, add: `{ f: 'my-poster.jpg', t: 'Title', c: 'editorial' },`
   (`c` = `editorial` or `concept`; add `wide: true` for a landscape poster)

## Add an image to a project page
In `script.js` → `PROJECTS` → the project → `groups` → `imgs`, add `['work/file.jpg', 'Caption']`.

## Add a video
Put `name.mp4` (under 25 MB) and a cover `name.jpg` in `assets/video/`,
add it to `VIDEOS`, then to `MAIN_REEL` and/or a project's `videos`.

## Publish on GitHub Pages
Upload everything inside this folder (including `.nojekyll`) to the root of the
`imadelouafi.github.io` repository. GitHub's web upload takes 100 files at a time:
upload in two rounds — first the `assets/video` folder (26 files), then everything else (130 files).
Reload with `Cmd + Shift + R`.
