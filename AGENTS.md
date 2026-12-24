# Notes for agents working in this repository

A static portfolio: plain HTML, CSS and ES modules, no framework, no build step to serve it. GitHub Pages publishes the `site` branch as it stands.

## Commands

```bash
python3 -m http.server 12000    # serve the site locally
node scripts/check.mjs          # placeholders, asset and sitemap checks (CI runs this)
node scripts/build-pages.mjs    # cv.html, projects/*, notes.html, feed.xml, sitemap.xml, data/pages.json
node scripts/pack-data.mjs      # data/catalog.json.gz
node scripts/refresh-feed.mjs   # data/feed.json from the publishers' feeds (needs network)
node scripts/version.mjs        # stamp index.html's css/js with the current commit
node scripts/optimise-images.mjs # re-encode heavy pictures (needs sharp)
```

## Conventions

- Content lives in `js/data.js`: `window.PORTFOLIO` for the site, and the `SITE` object for the canonical URL, the contact email and the analytics provider.
- Files under `cv.html`, `projects/`, `notes.html`, `feed.xml`, `sitemap.xml` and `data/pages.json` are generated and committed. Regenerate them; do not hand-edit.
- Every page carries an absolute canonical and `og:image`; `scripts/check.mjs` fails the build without them.
- No runtime dependencies. three.js and the voice library come from a CDN through the import map in `index.html`; everything else is local.
- Any change under `css/` or `js/` needs `node scripts/version.mjs` before committing, or browsers keep the old file for ten minutes.
