# Notes for agents working in this repository

A static portfolio: plain HTML, CSS and ES modules, no framework, no build step to serve it. GitHub Pages publishes the `site` branch as it stands.

## Commands

```bash
python3 -m http.server 12000    # serve the site locally
node scripts/check.mjs          # placeholders, asset and sitemap checks (CI runs this)
node scripts/build-pages.mjs    # cv.html, projects/*, notes/*, notes.html, feed.xml, sitemap.xml, data/pages.json, data/posts.json
node scripts/pack-data.mjs      # data/catalog.json.gz
node scripts/refresh-feed.mjs   # data/feed.json from the publishers' feeds (needs network)
node scripts/version.mjs        # stamp index.html's css/js with the current commit
node --test scripts/lib/*.test.mjs  # the Markdown renderer
node scripts/optimise-images.mjs # re-encode heavy pictures (needs sharp)
```

## Conventions

- Content lives in `js/data.js`: `window.PORTFOLIO` for the site, and the `SITE` object for the canonical URL, the contact email and the analytics provider.
- Files under `cv.html`, `projects/`, `notes/`, `notes.html`, `feed.xml`, `sitemap.xml`, `data/pages.json` and `data/posts.json` are generated and committed. Regenerate them; do not hand-edit.
- A note is one Markdown file in `data/notes/` with `title`, `date`, `summary` and `tags` in the front matter; the file name is the URL. `scripts/lib/markdown.mjs` renders it, and `scripts/check.mjs` fails if a post is missing its page, feed item or sitemap entry.
- Every page carries an absolute canonical and `og:image`; `scripts/check.mjs` fails the build without them.
- No runtime dependencies. three.js and the voice library come from a CDN through the import map in `index.html`; everything else is local.
- Any change under `css/` or `js/` needs `node scripts/version.mjs` before committing, or browsers keep the old file for ten minutes.

## Styling

- Four layers, in order: `css/style.css` (structure and behaviour), `css/refresh.css` (editorial skin),
  `css/theme.css` (the product skin now on top), `css/page.css` (standalone pages). `index.html` and the
  template in `scripts/build-pages.mjs` must both link all of them.
- `css/theme.css` is the place for visual changes: it redefines the tokens (`--bg`, `--surface`, `--line`,
  `--ink*`, `--card`, `--accent`, `--radius`, `--gap`, `--pad`, `--shadow-*`) and overrides component
  rules. Keep it to tokens, 1px borders and small shadows; add a rule to `style.css` only for structure.
- The dashboard, the library and the assistant scene size themselves with
  `calc(100dvh - var(--bar) - var(--gap))`, so `main`'s bottom padding must stay `var(--gap)`.
  Side gutters use `var(--pad)` and are free to change.
- The dark instrument panels (`--card`) carry canvas artwork; do not flatten them to light surfaces.
  The Radar "trending open models" strip is artwork too: it keeps its own hue gradient.
