# Aphelion Core Technologies

Static landing site for Aphelion Core Technologies, the studio of Ash J. Ryker. One builder plans and coordinates games and humanitarian technology with Grok, which runs a team of AI agents.

The site is plain HTML, CSS, and a small amount of vanilla JavaScript. There is no build step. `index.html` is at the repository root. Styles, script, and the icon are in `assets/`.

## GitHub Pages

Serve the site from the `main` branch, folder `/` (root):

1. Open this repository's **Settings**.
2. Open **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch **main** and folder **/ (root)**.
5. Save.

A `.nojekyll` file is included so Pages serves these files as they are. Asset paths are relative, so the site works when the repository is published as a project site.

## Local preview

From this folder:

```bash
python3 -m http.server
```

Then open the local address the server prints. `index.html` also opens directly in a browser.
