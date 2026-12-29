# Notes for agents working in this repository

A static portfolio: plain HTML, CSS and ES modules, no framework, no build step to serve it. GitHub Pages publishes the `site` branch as it stands.

## Commands

```bash
python3 -m http.server 12000    # serve the site locally
node scripts/check.mjs          # placeholders, assets, sitemap, feed, share cards, weight (CI runs this)
node scripts/check-links.mjs    # follows every outside link (needs network; monthly in CI)
node scripts/build-pages.mjs    # cv.html, projects/*, notes/*, notes.html, feed.xml, sitemap.xml, data/pages.json, data/posts.json
node scripts/pack-data.mjs      # data/catalog.json.gz
node scripts/refresh-feed.mjs   # data/feed.json from the publishers' feeds (needs network)
node scripts/version.mjs        # stamp index.html and 404.html with the current commit
node --test scripts/lib/*.test.mjs  # the Markdown renderer
node scripts/optimise-images.mjs # re-encode heavy pictures (needs sharp)
```

## Conventions

- Content lives in `js/data.js`: `window.PORTFOLIO` for the site, and the `SITE` object for the canonical URL, the contact email and the analytics provider.
- Files under `cv.html`, `projects/`, `notes/`, `notes.html`, `feed.xml`, `sitemap.xml`, `data/pages.json` and `data/posts.json` are generated and committed. Regenerate them; do not hand-edit.
- A note is one Markdown file in `data/notes/` with `title`, `date`, `summary` and `tags` in the front matter; the file name is the URL. `scripts/lib/markdown.mjs` renders it, and `scripts/check.mjs` fails if a post is missing its page, feed item or sitemap entry.
- `draft: true` in that front matter holds a note back everywhere: no page, no feed item, no sitemap
  entry, not counted in `data/posts.json`. Delete the line (or set it to `false`) and rebuild to publish.
  `scripts/check.mjs` fails if a draft still has a page, and the summary line reports how many it held back.
- Every page carries an absolute canonical and `og:image`; `scripts/check.mjs` fails the build without them.
- No runtime dependencies. three.js and the voice library come from a CDN through the import map in `index.html`; everything else is local.
- Any change under `css/` or `js/` needs `node scripts/version.mjs` before committing, or browsers keep the old file for ten minutes.

## Styling

- Five layers, in order: `css/style.css` (structure and behaviour), `css/refresh.css` (editorial skin),
  `css/theme.css` (the product skin), `css/page.css` (standalone pages), `css/layout.css` (where things sit:
  the frame, the header band, the grids). `index.html` and the template in `scripts/build-pages.mjs` must
  both link all of them. Load `layout.css` last so its placement wins.
- `css/layout.css` holds the frame and the placement: `--frame` (the widest the content gets before it
  centres), `.topbar` and `main` share the same inline padding, every page opens with a hairline band,
  the dashboard is a 12-column bento, the projects grid is three up (two up on tablets, with the last row
  closed by `:has()`), the library stacks two full-width shelves beside a sticky label rail, and a project
  page puts its story on the left and its tags and buttons in a right rail. Placement rules must be scoped
  to their view (`.dash .card-map`, not `.card-map`): the same class names appear on other views.
- `css/theme.css` is the place for visual changes: it redefines the tokens (`--bg`, `--mesh-*`, `--glass*`,
  `--well`, `--rim`, `--line`, `--ink*`, `--card`, `--accent`, `--butter`, `--radius`, `--gap`, `--pad`,
  `--shadow-*`) and overrides component rules. Add a rule to `style.css` only for structure.
- `a.card` in `css/refresh.css` sets `display: block` at one class more than a bare `.card-*` rule, and
  loads after `style.css`, so a card that lays itself out another way (the jukebox card is a grid) has to
  outrank it — `.dash .card-jukebox`, not `.card-jukebox`.
- The skin is "calm glass", after the Murmura demo: a warm neutral canvas (`--bg`) with three soft lights
  behind it (`body::before`, `--mesh-a/b/c` - aqua, butter, sky), panels as white glass (`--glass*`, 1px lit
  rim `--rim`, one soft shadow), controls as pills (radius 999px, ink fill for the active one), and Urbanist
  for every face (self-hosted in `fonts/urbanist-var.woff2`; mono is only for figures and coordinates).
  Two voices of colour: `--accent` pine for links and the active state, `--butter` for the second reading
  (the far end of the hour dial, `tool-pick`). Glass needs `backdrop-filter` to read as glass; keep it off
  small chips if a page ever feels slow.
- The dashboard, the library and the assistant scene size themselves with
  `calc(100dvh - var(--bar) - var(--gap))`, so `main`'s bottom padding must stay `var(--gap)`.
  Side gutters use `var(--pad)` and are free to change.
- Two themes, one recipe: `[data-theme="dark"]` in `css/theme.css` only re-points the tokens (night canvas,
  deep wash, 5-13% white glass, `--fill`/`--on-fill` inverting the ink pill, pine lifted for a dark ground).
  A component that reads correctly in light should need no dark rule; if it does, it is because it hardcoded
  a colour, so give it a token instead.
- Three surface tokens, in order of how much they have to hide: `--glass*` (things you only glance at),
  `--pane` (things that carry type over other content: the dialog, the drawer, the assistant panel, the
  standalone pages' card; solid in the dark), and `--card` (the instrument panels that carry artwork).
- The theme is decided before the first paint by an inline script in both `index.html` and the template in
  `scripts/build-pages.mjs` (stored choice, else `prefers-color-scheme`); `js/theme.js` owns the switches
  (`[data-theme-toggle]`) and keeps the `theme-color` meta in step. Add a switch anywhere by giving a button
  that attribute.
- The dark instrument panels (`--card`) carry canvas artwork; do not flatten them to light surfaces.
  The Radar "trending open models" strip is artwork too: it keeps its own hue gradient.


## Publishing a change

1. Edit, then `node scripts/version.mjs` if anything under `css/` or `js/` changed, then
   `node scripts/build-pages.mjs` if `js/data.js` or `data/notes/` changed.
2. `node scripts/check.mjs` and `node --test scripts/lib/*.test.mjs` must pass.
3. Look at the change in a browser on `http://localhost:12000` — desktop and a narrow
   window, light and dark, and the CV through the print dialog (it should be exactly two
   A4 sheets).
4. Commit to `site` and push: Pages publishes the branch as it stands, so `git push` is
   the deploy. There is no build step on the server.
5. Check the live copy: `curl -s https://antonocik.github.io/antono-portfolio/index.html | grep -o 'v=[0-9a-z-]*' | head`
   should show the stamp you just built, and the page should render.


## What the checks are for

- `scripts/check.mjs` guards what has actually broken here: a placeholder address
  shipping, a page pointing at a file that is not there, an unstamped asset, a share
  card pointing at a missing picture, a film loaded before anyone asked for it.
- `lighthouse.yml` holds the three page shapes (a view, a project page, the CV) to the
  budgets in `lighthouserc.json`. Local desktop runs at the time of writing: performance
  89 on the dashboard and 100 elsewhere, accessibility, best practices and SEO 100 on all
  three.
- The tunnel is a picture, not a control. Its cards shrink to a few pixels as they
  recede, so they were 7px touch targets and could not be named honestly; they are now
  plain divs inside an `aria-hidden` stage, still clickable with a mouse, while the same
  eleven projects are real buttons in the Projects view (nav → Projects, Enter opens the
  same popup) and the card carries a "My projects" link. Do not put tab stops back inside
  the tunnel without reading that first.
- Every page, including the 404, advertises `feed.xml` and decides the theme before the
  first paint: a page that links `theme.css` without the inline script behind it flashes
  light, and one without `js/theme.js` has a dead switch. `check.mjs` fails on both, which
  is how the 404 was caught carrying a light-only skin long after the rest of the site
  learned about dark.
- `index.html` and `404.html` are the two pages written by hand, so they are the two that
  carry a `?v=` stamp: `version.mjs` runs over both and `check.mjs` fails if they disagree
  on the token. Generated pages are rebuilt whole and need no stamp.
- `check-links.mjs` is the network one. It found two dead links the local checks could
  not see: a project repository that had gone away and a Streamlit demo that now asks
  the visitor to log in.
- A card is content, with one button laid over the whole of it — never a button that
  *contains* the card. A `<button>` may not hold headings or links, and a name given to
  it (`aria-label`) then hides the text it covers: axe calls that the card was 24 nested
  controls and 24 names that disagreed with what was on screen. So `.tool-front` /
  `.tool-back` (radar), `.pcard` (projects) and the `.book` covers (library) keep their
  words as ordinary content, and the control over them is an empty button with
  `inset: 0` and its own name; the heart, the ↗ and the sponsored button sit above it on
  `z-index: 2`. Text inside a card can be selected again, too.
- Books name themselves from their cover; the spine repeats the cover word for word, so
  the spine is `aria-hidden` instead of an `aria-label` that left half the visible text
  out.
- Meta text takes its colour from `--ink-3`, not from a hand-picked grey. `#9a9a9a` and
  `#8a8a8a` on the light surfaces came to 2.7–3.3:1 — the Radar view carried 21 contrast
  failures nothing had ever measured, and dark mode had a `#111` label on a dark pill.
- Lighthouse only looks at three page shapes, and a view reached by `#hash` is not one of
  them. Run axe over every view in both themes (`dashboard, projects, library, radar,
  profile, assistant`); that is where the card, heading-order, name and contrast defects
  above were found. All six are now clean in light and dark.
- A control whose visible text is two spans in a flex row (a label and its value) is read as
  one word: the brand came out "AntonoA", the Radar pills "SourceEverything", the project
  filters "All11". A `gap` is not a space to a screen reader, so put a real space text node
  between the halves — flex collapses it on screen and the name keeps the break — and give
  the control an `aria-label` (or set it as the value changes) whose text is the visible text
  with the same words in the same order. `aria-hidden` on the halves does *not* excuse them:
  `label-content-name-mismatch` still measures the text that is on screen.
- `<dialog>` + `showModal()` traps focus and gives Esc for free, but it does **not** stop the
  page behind from scrolling — the wheel over the backdrop moved it, and closing the panel
  left the reader somewhere else. `html:has(dialog[open]) { overflow: hidden }` holds it
  still, and `scrollbar-gutter: stable` on `html` keeps the bar's width from jumping the
  layout every time a panel opens.
- The conversation in the Assistant view rebuilds its `#rai-actions` form on every step, and a form
  thrown away takes the focused control with it: the browser then leaves focus on `<body>`, so a
  keyboard reader restarts at the top of the page each turn (and waking Ronie replaced the wake
  button with the panel the same way). `js/assistant.js` remembers that it was the reader who moved
  the conversation on (`restoreFocus`) and lands on the new step's first control, with the panel
  itself (`tabindex="-1"`) as the fallback when a line has no controls. Test it with
  `prefers-reduced-motion: reduce` — the typewriter is instant there, so a keyboard walk through
  wake → name → chat takes seconds instead of minutes.
- Known, not yet explained: in this container's headless Chromium **with software GL** (`--disable-gpu`)
  and `prefers-reduced-motion: reduce`, `#assistant` stops answering CDP calls within ~3 s (the
  production site does it too, so it predates the current work). The same page stays alive under
  `--use-gl=angle --use-angle=swiftshader`, and with motion allowed under `--disable-gpu`. Reproduce
  with `node ab.mjs <url>`; do not assume it is fixed until that run says "alive".
- Card art has to survive two frames: `.pcard-media` is 16:9 on a desktop and 4:3 under
  760px (`css/style.css`), and the phone's copy comes from `imageMobile`. A portrait phone
  composed to the edges of the 4:3 canvas looks complete in the file and cut in half in
  the grid — keep the subject inside the middle of the canvas and let the margins carry
  the glow. Counts that leave a ragged row take the closing rules in `css/layout.css`: the
  last card spans the grid with a 21:8 frame (21:9 or 16:9 for a widened pair), so a
  full-bleed art reads better than a floating window there. Sixteen projects is the
  `3n + 1` case, and the phone block now keeps those closing cards at 4:3 so their
  `imageMobile` is not cropped to a strip.
- The live copy cannot be screenshotted cold: the arrival screen waits on `requestAnimationFrame`,
  which headless Chromium stalls, so `--screenshot` returns the intro every time. Save
  `index.html` locally with `<base href="https://antonocik.github.io/antono-portfolio/">` and a
  `sessionStorage.setItem('arrival','1')` before `</head>`; the rest of the page then loads
  from the deploy and shows what is really published.
