# The View From Floor 12

A fogged window onto one Shanghai evening. Wipe the glass, change day and night, click the objects on the sill, and notice the empty spot that only a sealed time capsule can fill.

Plain HTML, CSS and JavaScript. No build step and no libraries.

## What it does

- Move the mouse (or a finger) across the glass to wipe the fog. A thin layer of fog slowly grows back.
- Press the yellow button, or click the sun or moon, to switch between day and night.
- It starts on day or night depending on the time on the visitor's own clock.
- Click the mug, plant or metro card on the sill to read a short note. The buttons under the picture do the same.
- The dashed "?" spot is where the object from the time capsule goes.

## Files

- `index.html`: the page and the buttons
- `style.css`: colors and layout
- `script.js`: everything that moves. Each section has a heading comment.

## Put it on GitHub Pages

1. Create a new public repository on GitHub, for example `floor-12`.
2. Upload `index.html`, `style.css`, `script.js` and `README.md` to the top level of the repository.
3. Go to **Settings > Pages**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/floor-12/`.

## Make it yours

The four notes are at the top of `script.js` in the `NOTES` object. Rewrite them with your own details.
