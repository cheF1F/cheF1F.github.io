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

## Security

This site has no server code, no logins, no forms and no database, so most web attacks have nothing to hit. What's in place:

- **Content Security Policy** (the `<meta http-equiv="Content-Security-Policy">` line near the top of each page). It tells browsers to only run scripts, styles, fonts and images that come from this site. If someone ever slipped a malicious `<script src="https://evil...">` into a page, the browser would refuse to load it.
  - Adding an image from `assets/` works with no changes.
  - Embedding something from another site (a YouTube video, a font from Google, an analytics script) will be **blocked** until you add that site to the policy on every page. Prefer self-hosting files instead.
  - Plain links (`<a href="https://...">`) to other sites are not affected.
- **No outside requests**: the font is self-hosted, there are no trackers, CDNs or third-party scripts.
- **No `innerHTML`** in `js/main.js`: text is inserted as plain text, so it can't be turned into code.
- **HTTPS** is provided by GitHub Pages (turn on "Enforce HTTPS" in Settings > Pages).

Things GitHub Pages can't do: it doesn't let you set HTTP security headers (like `X-Frame-Options`), so the site could be shown inside someone else's frame. Since the site has nothing to click that changes anything, the risk is low.

**Never commit** passwords, API keys, tokens, `.env` files, or private info (home address, phone number, student ID). This repo is public, and Git keeps old versions forever even after you delete a file.
