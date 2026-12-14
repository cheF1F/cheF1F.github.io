# My portfolio site

Live at **https://chef1f.github.io**

A static site (plain HTML, CSS and a little JavaScript, no build step) styled like a Linux terminal.

| File | What it does |
|---|---|
| `index.html` | Welcome page |
| `projects.html` | Projects |
| `other.html` | Notes, certs, cool finds |
| `css/style.css` | Colors, font and layout (colors are variables at the top) |
| `js/main.js` | Boot text, status bar clock, keyboard shortcuts (optional; the site works without it) |
| `assets/fonts/` | eurlatgr, Fedora's Linux console font (GPL-2.0-or-later, see its README) |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is |

## Preview locally

```
python -m http.server 8000
```
then open http://localhost:8000 (or use the VS Code "Live Server" extension).
