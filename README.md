# Antono — Portfolio

The personal site of **Antono**, an AI engineer in Jakarta, Indonesia. It is not a page of sections: it is a dashboard of small interactive instruments, a shelf of 3D books, a directory of AI tools, and a 3D robot who answers visitors' questions about him.

**Live:** <https://antonocik.github.io/antono-portfolio/>

No framework and no build step. Plain HTML, CSS and ES modules, served as static files from GitHub Pages (branch `site`).

---

## Pages

Every page is one `#hash` route inside a single `index.html`, shown and hidden by `js/main.js`.

| Route | Page | What it is |
| --- | --- | --- |
| `#dashboard` | Dashboard | Five live cards: ASCII portrait, hours dial, skill matrix, 3D project tunnel, world map |
| `#projects` | Projects | Filterable grid of 11 projects with detail popups |
| `#library` | Library | Case studies and certificates as 3D books on a shelf |
| `#radar` | Radar | AI news, trending open models, and a searchable directory of ~6,800 AI tools |
| `#profile` | Profile | Traits, a flip card with a self-assessment radar, and measured impact |
| `#assistant` | Ask Ronie | The 3D assistant: scripted tour, free chat, voice, and a guessing game |

Three pages are real files rather than hash routes, so they can be linked, shared and indexed on their own:

| Page | File | What it is |
| --- | --- | --- |
| CV | `cv.html` | The resume: summary, skills, experience and education, selected projects, certifications. The button prints it to PDF. |
| Project | `projects/<slug>.html` | One page per project, built from `js/data.js`, with its own title, description and structured data. Linked from each project's popup. |
| Notes | `notes.html`, `notes/<slug>.html` | Writing. Each post is one Markdown file in `data/notes/`. |

A custom `404.html`, `robots.txt`, `sitemap.xml`, `manifest.webmanifest` and the offline `sw.js` sit at the root.

Old and short addresses keep working: `/radar` and `/ronie` (also `radar.html` and `ronie.html`) forward to `#radar` and `#assistant`, and the retired `#tools` and `#case-study` routes are renamed to `#radar` and `#library` on the fly. The header carries four tabs; Profile and Ask Ronie open from the menu, from the dashboard's first card, or from their hash directly.

## What's on it

**Dashboard**

- **Hello Stranger** — Ronie's portrait drawn as a live ASCII hologram on a canvas, with scanlines, a sweeping scan bar, and a mouse-turned turntable. Click it to open the assistant.
- **Time spent in AI/ML** — an hours dial with two eras (Bekasi 2021, Purbalingga 2026) on an arc. The total is seeded by the date, so every visitor sees the same number, and it creeps up through the day.
- **AI skill matrix** — skills and tools as one bar strip, no scores. Hover a skill and the tools it uses light up, and the other way round.
- **Who are you?** — a 3D tunnel of floating project cards. Each hover answers the question with a different line.
- **My experience** — a dotted world map with pins from the experience list and animated arcs between them.

**Projects** — filter chips by category, grid or list view, and a popup per project with its cover (or launch film), tags, repo and live demo.

**Library** — case studies as standing 3D books with generated riso-style covers; open one for the story and the numbers. The second shelf holds the certificates, each with its brief, skills, credential id and a link to the issuer.

**Radar** — the newest AI headlines and the open models trending on Hugging Face, then a directory of AI tools you can search in plain words (typos included) and filter by source, price, category and sort order, plus a Top 50 and a New releases list.

**Profile** — four trait cards, a flip card with a self-assessed radar and a photo, and the impact numbers from his work.

**Ask Ronie** — R.O.N.I.E. (Ronie's Own Neural Intelligence Engine) in a three.js scene: an animated GLB robot with expressions and moves authored in Blender, a scripted conversation graph (work with Antono, drop a quick word, his journey, what he builds, how he works, fun facts), a free-chat mode when a chat backend is configured, a neural voice that runs on the visitor's own GPU, and a mind-reading guessing game. Composing an email opens a pre-written message in Gmail on a computer, and in the visitor's own mail app on a phone.

## Run it locally

The site needs to be served over HTTP: ES module imports, the JSON data and the 3D models are all blocked on `file://`.

```bash
python3 serve.py            # http://localhost:12000
python3 serve.py 8080       # any port
```

`serve.py` is a small static server that also maps the clean addresses `/radar` and `/ronie` to `index.html`, the way the deployed site routes them. Any static server works too:

```bash
python3 -m http.server 12000
```

There is nothing to install and nothing to compile: Python 3's standard library is the only requirement for `serve.py`. A browser with WebGL runs the 3D parts; WebGPU is needed only for Ronie's voice.

## Editing the content

Almost everything on the site comes from **`js/data.js`**, which sets a single `window.PORTFOLIO` object:

| Key | Drives |
| --- | --- |
| `name`, `shortName`, `tagline`, `status`, `bio`, `links` | Header, title, arrival screen, social links |
| `hello` | The greeting on the first dashboard card |
| `time` | The hours dial: total, `since` date, hours added per day, the two eras |
| `skills` | The skill matrix and the tools that light up with each skill |
| `tunnel` | The tunnel's question and the answers it cycles |
| `mapBounds`, `experience` | The world map's visible region and its pins |
| `projects` | The projects grid, the tunnel's cards, and every detail popup |
| `caseStudies`, `certifications` | The two shelves in the Library |
| `profile` | The Profile page: traits, persona card, highlights |
| `assistant` | Ronie: scripted steps, choices, inputs, the guessing game, `chatUrl`, `email` |

Cache busting is a query string: `js/data.js?v=7`, `js/main.js?v=12`, `css/style.css?v=5` and so on in `index.html`. Bump the number when you change a file and want browsers to refetch it.

The 3D model's credit lives in `assistant.model` in the same file, and the page renders it, so keep it if you swap the robot.

## Project layout

```
index.html              every view, plus the modals, in one document
serve.py                static server with the /radar and /ronie clean URLs
radar.html, ronie.html  shims that forward to #radar and #assistant
css/
  style.css             the base layer: arrival screen, cards, tunnel, books, Ronie's room
  refresh.css           the editorial layer on top: palette, type, surfaces, mobile menu
js/
  data.js               all content (edit this)
  main.js               routing, dashboard cards, tunnel, maps, books, popups, mail
  radar.js              Radar: feed, trending models, the tool directory
  assistant.js          Ronie: three.js scene, conversation, voice, game
  ui.js                 the mobile menu drawer
  excluded-tools.js     the shared exclusion check for tools
  ronie-ascii.json      Ronie's portrait, sampled for the ASCII hologram
  world-land.json       coastline rings for the dotted maps
  ronie-voice-worker.js Kokoro TTS in a worker, on WebGPU
data/
  tools.json            351 hand-picked AI tools in 12 categories
  catalog.json          4,495 GitHub projects, 841 Hugging Face Spaces, 1,108 Product Hunt tools
  catalog.json.gz       the same file, packed: what Radar actually downloads
  feed.json             the headlines and trending models, refreshed weekly
  excluded-tools.json   names, slugs and domains kept out of the directory
  notes/                one Markdown file per post: the source of the Notes pages
  posts.json            the index of posts, written by the build
  pages.json            project title to page, written by the build
fonts/                  Instrument Serif, Inter Tight and JetBrains Mono, self-hosted
projects/               one page per project
scripts/                the small build: pages, the packed catalogue, the feed, the checks
img/                    projects, covers, certificates, logos, tool icons, Ronie's spec sheet
models/                 rai-robot.glb, ronie-anims.glb, visor and emblem geometry
media/                  the smart glasses launch film
sw.js                   the offline shell
```

## Editing it

Almost everything is content, and it lives in `js/data.js`. Three settings at the top are the ones worth knowing:

```js
const SITE = {
  url: 'https://antonocik.github.io/antono-portfolio/', // canonical links, social previews
  email: '',   // the contact address. Empty: the menu offers GitHub and LinkedIn instead of a dead mailto
  analytics: { provider: '', code: '' }, // 'goatcounter' + site code, or 'plausible' + domain. Empty: off
};
```

`window.track(event, label, value, props)` is already called from the dashboard, Radar and Ronie. It forwards to whichever provider is named above, and does nothing when none is.

After changing `js/data.js`, or after adding a post to `data/notes/`, rebuild the generated pages:

```bash
node scripts/build-pages.mjs   # cv.html, projects/*, notes/*, notes.html, feed.xml, sitemap.xml, data/pages.json
node scripts/pack-data.mjs     # data/catalog.json.gz, after a catalogue refresh
node scripts/version.mjs       # stamp index.html's css/js with the current commit
node scripts/check.mjs         # no placeholders, every asset, sitemap and feed entry resolves
node --test scripts/lib/*.test.mjs  # the Markdown renderer
```

### Writing a note

A post is one Markdown file in `data/notes/`. The file name becomes the URL, so
`data/notes/auditing-a-rag-system.md` becomes `notes/auditing-a-rag-system.html`.

```markdown
---
title: The first thing I check in a RAG system
date: 2026-12-24
summary: One line for the list, the feed and the search result.
tags: evaluation, retrieval
---

The body. Headings, lists, quotes, fenced code, **bold**, *italic*, `code` and
[links](https://huggingface.co) all work.
```

Then `node scripts/build-pages.mjs`. The post gets its own page with a
`BlogPosting` block for search engines, an entry in `notes.html`, in `feed.xml`
and in `sitemap.xml`. `scripts/check.mjs` fails if a post is missing any of
those, or if `data/posts.json` is stale.

`scripts/refresh-feed.mjs` pulls the week's headlines and the trending open models; `.github/workflows/refresh-radar.yml` runs it every Monday and commits the result. `.github/workflows/ci.yml` runs the checks on every push.

## What is not in this repository

The front end is complete on its own, but two pieces it talks about live outside it:

- **`worker/`** — the Cloudflare Worker that powers Ronie's free chat and the `/feed` endpoint behind Radar's headlines. With `chatUrl: ''` in `js/data.js`, Ronie stays on the scripted conversation and Radar falls back to `data/feed.json`.
- **`scripts/build-catalog.mjs`, `scripts/tool-icons.py`** — the pipeline that rebuilds `data/catalog.json` from GitHub, Hugging Face and Product Hunt, and fetches the tool icons. The outputs it produces are committed here; `scripts/pack-data.mjs` only repacks them.

The service worker that pre-caches Ronie's voice model (`sw.js`) is also absent, so the 325 MB voice model is fetched on demand rather than stored on first visit.

## Performance and accessibility

- Views are `hidden` until their route opens, and Ronie (three.js, the robot, the voice) is only imported when someone asks for him.
- Images wait as `data-src` or `loading="lazy"` and are fetched as soon as a pointer, a touch or focus heads for their page, so pages are ready when opened.
- The JSON data is fetched once per session; Radar's catalogue is shared between the search, the Top 50 and the category lists, and arrives gzipped (`DecompressionStream`, with the plain file as a fallback) because GitHub Pages serves `.json` uncompressed.
- The typefaces are self-hosted and preloaded, so there is no third-party font request on the critical path. Inter Tight and JetBrains Mono ship as variable files: one file each for every weight.
- The robot is Draco/meshopt-compressed with 1024px textures (4.1 MB to 2.9 MB), and the launch film does not preload: it loads when someone presses play.
- A service worker keeps the shell (dashboard, CV, fonts) available offline; pages are network-first, so a deploy shows up straight away.
- `prefers-reduced-motion` turns off the arrival screen, the glitch effects and the animation loops; Ronie's voice only starts where WebGPU exists.
- Skip link, focus trapping and `aria-current` in the menu drawer, `aria-live` for Ronie's lines, and keyboard-operable cards (the greeting card is a real link).
- The pointer light can be switched off in the menu, and stays off; reduced motion skips it entirely.

## Credits

- Design and build adapted from [Raunak Patil's portfolio](https://raunakpatil.com), then rebranded and extended.
- Robot model: "Sci-fi O.B. Robot Unit TH-ICC02 (animated)" by [Jungle Jim](https://sketchfab.com/jungle_jim) on Sketchfab, [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/).
- [three.js](https://threejs.org) (MIT) and [kokoro-js](https://www.npmjs.com/package/kokoro-js) for the voice, both from jsDelivr.
- Typefaces: Instrument Serif, Inter Tight and JetBrains Mono (SIL Open Font License), self-hosted from Google Fonts.
- Radar's directory is built from GitHub, Hugging Face and Product Hunt; headlines stay with their publishers.

## License

No license file yet, so all rights are reserved by default: the writing, the images and the project write-ups are Antono's. Third-party assets keep their own licenses, listed above. Add a `LICENSE` if you want to allow reuse of the code.
