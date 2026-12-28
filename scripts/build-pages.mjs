/* Builds the pages that need to exist as real files rather than hash routes:
   the CV, one page per project, Notes, the RSS feed and the sitemap.

   Run it after editing data.js, or after adding a post to data/notes/:

       node scripts/build-pages.mjs

   Nothing here is needed to serve the site; the output is committed, which is
   what GitHub Pages publishes. */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { render as markdown, frontMatter, readingTime } from './lib/markdown.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://antonocik.github.io/antono-portfolio/';
const OUT = (p) => path.join(ROOT, p);

/* ---------- data ---------- */

function loadData() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(OUT('js/data.js'), 'utf8'), ctx);
  return ctx.window.PORTFOLIO;
}

const D = loadData();

/* One Markdown file per post in data/notes/. The file name is the URL, the
   front matter carries the title, the date and the summary, and the rest is
   rendered by scripts/lib/markdown.mjs. A file with `draft: true` is skipped
   everywhere: no page, no feed item, no sitemap entry. */
function loadPosts() {
  const dir = OUT('data/notes');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const { data, body } = frontMatter(fs.readFileSync(path.join(dir, file), 'utf8'));
      const name = file.replace(/\.md$/, '');
      return {
        slug: slug(data.slug || name),
        title: clean(data.title || name.replace(/[-_]+/g, ' ')),
        date: (data.date || '').slice(0, 10) || '1970-01-01',
        summary: clean(data.summary || data.description || ''),
        tags: String(data.tags || '')
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        html: markdown(body),
        minutes: readingTime(body),
        draft: /^(true|yes|1)$/i.test(String(data.draft || '').trim()),
      };
    })
    .filter((post) => !post.draft)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}


/* ---------- helpers ---------- */

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const slug = (s) =>
  String(s)
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();

const truncate = (s, n) => {
  const t = clean(s);
  return t.length <= n ? t : `${t.slice(0, n - 1).replace(/[,.;:\s]+\S*$/, '')}…`;
};

const shortDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

const posts = loadPosts();
const postUrl = (p) => `notes/${p.slug}.html`;

/* ---------- shell ---------- */

function head({ title, description, canonical, image = `${SITE}img/og.png`, jsonld = [], base = '' }) {
  const ld = jsonld.length
    ? `\n  <script type="application/ld+json">\n  ${JSON.stringify(
        { '@context': 'https://schema.org', '@graph': jsonld },
        null,
        2,
      ).replace(/\n/g, '\n  ')}\n  </script>`
    : '';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#eff1ee">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="author" content="${esc(D.name)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${esc(canonical)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(D.name)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc(image)}">
  <meta property="og:image:alt" content="${esc(title)}">
  <meta property="og:locale" content="en_GB">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(image)}">
  <link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
  <link rel="icon" href="${base}favicon.ico" sizes="32x32">
  <link rel="apple-touch-icon" href="${base}apple-touch-icon.png">
  <link rel="alternate" type="application/rss+xml" title="${esc(D.name)} · Notes" href="${base}feed.xml">
  <link rel="preload" href="${base}fonts/inter-tight-var.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${base}fonts/instrument-serif-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${base}css/fonts.css">
  <script>
    // the theme before the first paint: a stored choice, else the system's
    (function () {
      var choice = null;
      try { choice = localStorage.getItem('theme'); } catch (e) {}
      if (choice !== 'dark' && choice !== 'light') choice = 'auto';
      var d = document.documentElement;
      d.dataset.themeChoice = choice;
      d.dataset.theme = choice === 'auto'
        ? (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : choice;
    })();
  </script>
  <link rel="stylesheet" href="${base}css/page.css">
  <link rel="stylesheet" href="${base}css/theme.css">${ld}
  <link rel="stylesheet" href="${base}css/layout.css">${ld}
</head>`;
}

function bar(base) {
  return `  <header class="bar">
    <a class="brand" href="${base}index.html"><i aria-hidden="true"></i>${esc(D.name)}</a>
    <nav aria-label="Pages">
      <a href="${base}index.html#projects">Projects</a>
      <a href="${base}index.html#library" class="hide-sm">Library</a>
      <a href="${base}cv.html">CV</a>
      <a href="${base}notes.html" class="hide-sm">Notes</a>
    </nav>
    <button class="theme-btn" type="button" data-theme-toggle aria-pressed="false" aria-label="Switch to dark theme">
      <svg class="i-moon" viewBox="0 0 20 20" aria-hidden="true"><path d="M16.4 12.3A7 7 0 0 1 7.7 3.6a7 7 0 1 0 8.7 8.7Z"/></svg>
      <svg class="i-sun" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="3.6"/><path d="M10 1.7v2M10 16.3v2M1.7 10h2M16.3 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M15.8 4.2l-1.4 1.4M5.6 14.4l-1.4 1.4"/></svg>
    </button>
  </header>`;
}

function foot(base) {
  const links = (D.links || [])
    .filter((l) => /^https?:|^mailto:/.test(l.href))
    .map((l) => `<a href="${esc(l.href)}"${/^https:/.test(l.href) ? ' target="_blank" rel="me noopener"' : ''}>${esc(l.label)}</a>`)
    .join('');
  return `  <footer class="foot">
    <span>${esc(D.name)} · ${esc(D.tagline)}</span>
    ${links}
  </footer>`;
}

function shell({ title, description, canonical, image, jsonld, base = '', body }) {
  return `${head({ title, description, canonical, image, jsonld, base })}
<body>
  <div class="wrap">
${bar(base)}
${body}
${foot(base)}
  </div>
  <script src="${base}js/data.js"></script>
  <script src="${base}js/site.js"></script>
  <script src="${base}js/theme.js"></script>
</body>
</html>
`;
}

/* ---------- the CV ---------- */

function buildCV() {
  const contact = [
    D.site?.email ? `<a href="mailto:${esc(D.site.email)}">${esc(D.site.email)}</a>` : '',
    ...(D.links || [])
      .filter((l) => /^https?:/.test(l.href))
      .map((l) => `<a href="${esc(l.href)}" target="_blank" rel="me noopener">${esc(l.label)}</a>`),
  ].filter(Boolean);

  const roles = (D.experience || [])
    .map(
      (e) => `        <div class="cv-role">
          <span class="when">${esc(e.years)}</span>
          <div>
            <div class="what">${esc(e.role)}</div>
            <div class="where">${esc(e.org)}${e.place ? ` · ${esc(e.place)}` : ''}</div>
          </div>
        </div>`,
    )
    .join('\n');

  const skillNames = (D.skills?.items || []).map((s) => s.name);
  const tools = [...new Set((D.skills?.items || []).flatMap((s) => s.tools || []))].sort();

  const projects = (D.projects || [])
    .slice(0, 6)
    .map(
      (p) => `          <li><b>${esc(p.title)}</b> <span class="muted small">(${esc(p.year)} · ${esc(p.category)})</span><br>
            ${esc(truncate(p.description, 190))}</li>`,
    )
    .join('\n');

  const certs = (D.certifications || [])
    .map(
      (c) => `          <li>${esc(c.title)} <span class="muted small">· ${esc(c.issuer)}${c.date ? `, ${esc(c.date)}` : ''}</span></li>`,
    )
    .join('\n');

  const body = `    <main>
      <p class="kicker">Curriculum vitae</p>
      <div class="cv-head">
        <div>
          <h1>${esc(D.name)}</h1>
          <p class="lede">${esc(D.tagline)} · open to work</p>
        </div>
        <div class="cv-contact">${contact.join('')}</div>
      </div>

      <div class="actions no-print">
        <button class="btn" type="button" onclick="window.print()">Download PDF</button>
        <a class="btn ghost" href="index.html">Back to the site</a>
      </div>

      <div class="card-panel" style="margin-top: 26px">
        <section class="cv-section" style="margin-top: 0">
          <h2>Summary</h2>
          <p>${esc(D.bio)}</p>
        </section>

        <section class="cv-section">
          <h2>Skills</h2>
          <ul class="cv-skills">${skillNames.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          <p class="small muted" style="margin-top: 12px">Tools: ${tools.map(esc).join(' · ')}</p>
        </section>

        <section class="cv-section">
          <h2>Experience &amp; education</h2>
${roles}
        </section>

        <section class="cv-section">
          <h2>Selected projects</h2>
          <ul class="cv-list">
${projects}
          </ul>
        </section>

        <section class="cv-section">
          <h2>Certifications</h2>
          <ul class="cv-list">
${certs}
          </ul>
        </section>

        <p class="cv-foot">${esc(D.name)} · ${esc(D.tagline)}. The full version, with links and screenshots, is at <a href="${SITE}">${SITE.replace(/^https?:\/\//, '')}</a>.</p>
      </div>
    </main>`;

  const jsonld = [
    {
      '@type': 'Person',
      '@id': `${SITE}#person`,
      name: D.name,
      jobTitle: 'AI Engineer',
      description: clean(D.bio),
      url: SITE,
      image: `${SITE}img/profile.webp`,
      knowsAbout: skillNames,
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Liverpool' },
      address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
      sameAs: (D.links || []).filter((l) => /^https:/.test(l.href)).map((l) => l.href),
    },
  ];

  return shell({
    title: `${D.name} · CV`,
    description: `Curriculum vitae for ${D.name}, ${D.tagline.toLowerCase()} in Jakarta, Indonesia: skills, experience, projects and certifications.`,
    canonical: `${SITE}cv.html`,
    jsonld,
    body,
  });
}

/* ---------- one page per project ---------- */

function buildProject(p, all) {
  const url = `projects/${slug(p.title)}.html`;
  const description = truncate(p.description, 155);
  const image = p.image ? `${SITE}${String(p.image).split('?')[0]}` : undefined;
  const others = all
    .filter((o) => o !== p)
    .slice(0, 4)
    .map(
      (o) => `          <li><a href="${slug(o.title)}.html"><b>${esc(o.title)}</b> <span>${esc(o.year)} · ${esc(o.category)}</span></a></li>`,
    )
    .join('\n');

  const actions = [
    p.link && p.link !== '#'
      ? `<a class="btn" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.linkText ? p.linkText.replace(/\s*↗$/, '') : 'See the code')}</a>`
      : '',
    p.demo
      ? `<a class="btn ghost" href="${esc(p.demo.startsWith('#') ? `../index.html${p.demo}` : p.demo)}"${p.demo.startsWith('#') ? '' : ' target="_blank" rel="noopener"'}>${esc(p.demoText || 'Try it')}</a>`
      : '',
    p.video ? `<a class="btn ghost" href="../${esc(p.video.split('?')[0])}" target="_blank" rel="noopener">Watch the film</a>` : '',
  ]
    .filter(Boolean)
    .join('\n        ');

  const body = `    <main>
      <p class="kicker"><a href="../index.html#projects">Projects</a> · ${esc(p.category)} · ${esc(p.year)}</p>
      <h1>${esc(p.title)}</h1>
      ${p.image ? `<div class="hero" style="margin-top: 20px"><img src="../${esc(p.image)}" alt="${esc(p.title)}" width="1200" height="750"></div>` : ''}
      <div class="meta-row">${(p.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
      <div class="prose">
        <p>${esc(p.description)}</p>
        ${p.brief ? `<p>${esc(p.brief)}</p>` : ''}
      </div>
      <div class="actions">
        ${actions}
      </div>
      <section class="more-projects">
        <h2>More projects</h2>
        <ul>
${others}
        </ul>
      </section>
    </main>`;

  const jsonld = [
    {
      '@type': 'CreativeWork',
      name: p.title,
      description: clean(p.description),
      url: `${SITE}${url}`,
      image,
      dateCreated: p.year ? String(p.year) : undefined,
      keywords: (p.tags || []).join(', '),
      author: { '@type': 'Person', '@id': `${SITE}#person`, name: D.name },
      sameAs: p.link && p.link !== '#' ? p.link : undefined,
    },
  ];

  return {
    url,
    html: shell({
      title: `${p.title} · ${D.name}`,
      description,
      canonical: `${SITE}${url}`,
      image,
      jsonld,
      base: '../',
      body,
    }),
  };
}

/* ---------- notes ---------- */

function buildNotes() {
  const list = posts
    .map(
      (p) => `        <li><a href="${esc(postUrl(p))}">
          <h3>${esc(p.title)}</h3>
          <time datetime="${esc(p.date)}">${esc(shortDate(p.date))}</time> · ${p.minutes} min read
          ${p.summary ? `<p class="muted" style="margin: 6px 0 0">${esc(p.summary)}</p>` : ''}
        </a></li>`,
    )
    .join('\n');

  const body = `    <main>
      <p class="kicker">Notes</p>
      <h1>Writing</h1>
      <p class="lede">Things learned while building: evaluation, retrieval, agents, and the parts that break in production.</p>
      ${
        posts.length
          ? `<ul class="notes">\n${list}\n      </ul>`
          : `      <p class="empty muted">Nothing published yet. A post is one Markdown file in <code>data/notes/</code>; run <code>node scripts/build-pages.mjs</code> and it appears here and in the feed.</p>`
      }
    </main>`;

  return shell({
    title: `Notes · ${D.name}`,
    description: `Writing by ${D.name} on LLM evaluation, retrieval and AI agents.`,
    canonical: `${SITE}notes.html`,
    body,
  });
}

function buildPost(p, all) {
  const others = all
    .filter((o) => o !== p)
    .slice(0, 3)
    .map((o) => `          <li><a href="${esc(o.slug)}.html"><b>${esc(o.title)}</b> <span>${esc(shortDate(o.date))}</span></a></li>`)
    .join('\n');

  const body = `    <main>
      <p class="kicker"><a href="../notes.html">Notes</a> · ${esc(shortDate(p.date))} · ${p.minutes} min read</p>
      <h1>${esc(p.title)}</h1>
      ${p.tags.length ? `<div class="meta-row">${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>` : ''}
      <article class="prose post">
${p.html}
      </article>
      ${
        others
          ? `<section class="more-projects">
        <h2>More notes</h2>
        <ul>
${others}
        </ul>
      </section>`
          : ''
      }
    </main>`;

  const jsonld = [
    {
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.summary || truncate(p.html.replace(/<[^>]+>/g, ' '), 155),
      url: `${SITE}${postUrl(p)}`,
      datePublished: p.date,
      dateModified: p.date,
      author: { '@type': 'Person', name: D.name, url: SITE },
      keywords: p.tags.join(', ') || undefined,
    },
  ];

  return shell({
    title: `${p.title} · ${D.name}`,
    description: p.summary || truncate(p.html.replace(/<[^>]+>/g, ' '), 155),
    canonical: `${SITE}${postUrl(p)}`,
    jsonld,
    base: '../',
    body,
  });
}

function buildFeed() {
  const items = posts
    .map(
      (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${esc(SITE + postUrl(p))}</link>
      <guid isPermaLink="true">${esc(SITE + postUrl(p))}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      ${p.summary ? `<description>${esc(p.summary)}</description>` : ''}
      ${p.tags.map((t) => `<category>${esc(t)}</category>`).join('\n      ')}
    </item>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(D.name)} · Notes</title>
    <link>${SITE}notes.html</link>
    <atom:link href="${SITE}feed.xml" rel="self" type="application/rss+xml"/>
    <description>Writing by ${esc(D.name)} on LLM evaluation, retrieval and AI agents.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
}

/* ---------- sitemap ---------- */

function buildSitemap(projectUrls) {
  // (no <lastmod>: a build on a different day would then always look like a change,
  // and the CI job that checks the committed output is current would never pass)
  const urls = [
    ['', '1.0', 'weekly'],
    ['cv.html', '0.9', 'monthly'],
    ['notes.html', '0.7', 'weekly'],
    ...posts.map((p) => [postUrl(p), '0.6', 'monthly']),
    ...projectUrls.map((u) => [u, '0.8', 'monthly']),
  ];
  const entries = urls
    .map(
      ([u, priority, freq]) => `  <url>
    <loc>${SITE}${u}</loc>
    <changefreq>${freq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

/* ---------- write ---------- */

const projects = D.projects || [];
fs.mkdirSync(OUT('projects'), { recursive: true });

const pages = {};
for (const p of projects) {
  const { url, html } = buildProject(p, projects);
  fs.writeFileSync(OUT(url), html);
  pages[p.title] = url;
}

fs.mkdirSync(OUT('notes'), { recursive: true });
for (const p of posts) fs.writeFileSync(OUT(postUrl(p)), buildPost(p, posts));

fs.writeFileSync(OUT('cv.html'), buildCV());
fs.writeFileSync(OUT('notes.html'), buildNotes());
fs.writeFileSync(OUT('feed.xml'), buildFeed());
fs.writeFileSync(OUT('sitemap.xml'), buildSitemap(Object.values(pages)));
fs.writeFileSync(OUT('data/pages.json'), `${JSON.stringify(pages, null, 2)}\n`);

/* the index of posts, for anything that wants the list without reading the folder */
const index = posts.map((p) => ({
  title: p.title,
  date: p.date,
  summary: p.summary,
  tags: p.tags,
  url: postUrl(p),
}));
fs.writeFileSync(OUT('data/posts.json'), `${JSON.stringify({ posts: index }, null, 2)}\n`);

console.log(
  `built ${Object.keys(pages).length} project pages, ${posts.length} notes, the CV, feed.xml and sitemap.xml`,
);
