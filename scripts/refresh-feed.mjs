/* Refreshes the Radar's headlines and the trending open models.

       node scripts/refresh-feed.mjs

   Reads the same sources the page credits, keeps the newest handful from each,
   and writes data/feed.json. If a source is unreachable it is skipped and the
   items it already contributed stay as they were, so a bad day upstream does
   not empty the page. Run weekly by .github/workflows/refresh-radar.yml. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FEED = path.join(ROOT, 'data/feed.json');

const FEEDS = [
  { source: 'TechCrunch', url: 'https://techcrunch.com/category/artificial-intelligence/feed/', lab: false },
  { source: 'The Verge', url: 'https://www.theverge.com/rss/ai-artificial-intelligence/index.xml', lab: false },
  { source: 'MIT Technology Review', url: 'https://www.technologyreview.com/topic/artificial-intelligence/feed', lab: false },
  { source: 'OpenAI', url: 'https://openai.com/news/rss.xml', lab: true },
  { source: 'Ars Technica', url: 'https://feeds.arstechnica.com/arstechnica/technology-lab', lab: false },
  { source: 'Hugging Face', url: 'https://huggingface.co/blog/feed.xml', lab: true },
  { source: 'Google', url: 'https://blog.google/technology/ai/rss/', lab: true },
  { source: 'The Decoder', url: 'https://the-decoder.com/feed/', lab: false },
  { source: 'Google DeepMind', url: 'https://deepmind.google/blog/rss.xml', lab: true },
];

const PER_SOURCE = 5;
const TOTAL = 30;

/* ---------- tiny XML helpers (feeds are simple and well formed enough) ---------- */

const decode = (s) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, 'i'));
  return m ? decode(m[1]) : '';
};

const attr = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*url="([^"]+)"`, 'i')) || xml.match(new RegExp(`<${name}[^>]*href="([^"]+)"`, 'i'));
  return m ? decode(m[1]) : '';
};

// (searched on the raw item: the markup inside <description> is where most feeds keep it)
const imageOf = (item) => {
  const media =
    item.match(/<media:(?:content|thumbnail)[^>]*url="([^"]+)"/i) ||
    item.match(/<enclosure[^>]*url="([^"]+)"/i) ||
    item.match(/<img[^>]*src="([^"]+)"/i);
  return media ? decode(media[1]) : '';
};

// some feeds (MIT Technology Review's topic feed, for one) carry the odd story that
// is not about AI at all; a headline only makes the page if it says something AI-ish
const AI_TERMS =
  /\b(ai|a\.i\.|agi|llm|llms|model|models|agent|agents|agentic|gpt|chatgpt|claude|gemini|llama|mistral|qwen|deepseek|openai|anthropic|deepmind|hugging ?face|machine learning|neural|chatbot|inference|training|dataset|diffusion|transformer|robot|robotics|nvidia|gpu|copilot|multimodal)\b/i;

const TOPICS = [
  [/model|llm|gpt|claude|gemini|llama|mistral|qwen|weights|checkpoint|diffusion|embedding/i, 'Models'],
  [/agent|tool|app|launch|release|sdk|api|plugin|assistant/i, 'Agents'],
  [/safety|policy|regulat|law|copyright|lawsuit|privacy|ban|ethic|alignment/i, 'Policy'],
  [/chip|gpu|nvidia|tpu|hardware|data ?cent|cluster|wafer/i, 'Hardware'],
  [/research|paper|benchmark|study|dataset|arxiv|breakthrough/i, 'Research'],
  [/funding|raise|valuation|acquisition|revenue|ipo|deal|market/i, 'Business'],
];

const topicOf = (title) => (TOPICS.find(([re]) => re.test(title)) || [null, null])[1];

/* ---------- fetch ---------- */

async function fetchFeed(feed) {
  const res = await fetch(feed.url, {
    headers: { 'user-agent': 'antono-portfolio feed bot (+https://github.com/antonocik/antono-portfolio)', accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml' },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`${feed.source}: HTTP ${res.status}`);
  const xml = await res.text();
  const items = [...xml.matchAll(/<(item|entry)\b[\s\S]*?<\/\1>/gi)].map((m) => m[0]);
  return items
    .map((item) => {
      const title = tag(item, 'title');
      const link = tag(item, 'link') || attr(item, 'link');
      const date = tag(item, 'pubDate') || tag(item, 'published') || tag(item, 'updated') || tag(item, 'dc:date');
      const when = date ? new Date(date) : null;
      if (!title || !link || !when || Number.isNaN(when.getTime())) return null;
      // (the headline itself has to say it: summaries are full of incidental mentions)
      if (!AI_TERMS.test(title)) return null;
      return {
        title,
        link,
        source: feed.source,
        lab: feed.lab,
        date: when.toISOString(),
        topic: topicOf(title),
        image: imageOf(item),
      };
    })
    .filter(Boolean)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, PER_SOURCE);
}

async function fetchModels() {
  const res = await fetch('https://huggingface.co/api/models?sort=likes7d&direction=-1&limit=10', {
    headers: { 'user-agent': 'antono-portfolio feed bot' },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`Hugging Face: HTTP ${res.status}`);
  const list = await res.json();
  return list.map((m) => ({
    id: m.id,
    name: m.id.split('/')[1] || m.id,
    maker: m.id.split('/')[0],
    task: (m.pipeline_tag || '').replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) || 'Model',
    likes: m.likes ?? 0,
    downloads: m.downloads ?? 0,
    link: `https://huggingface.co/${m.id}`,
  }));
}

// Feeds often ship no picture. The article's own og:image is a fair substitute,
// and a card without one still works, so failures are ignored.
async function ogImage(url) {
  try {
    const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; antono-portfolio feed bot)' }, signal: AbortSignal.timeout(10000) });
    if (!res.ok) return '';
    const html = (await res.text()).slice(0, 200000);
    const m =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i) ||
      html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i);
    return m ? decode(m[1]) : '';
  } catch {
    return '';
  }
}

/* ---------- merge ---------- */

const old = JSON.parse(fs.readFileSync(FEED, 'utf8'));

const fresh = [];
for (const feed of FEEDS) {
  try {
    const items = await fetchFeed(feed);
    console.log(`${feed.source}: ${items.length} new items`);
    fresh.push(...items);
  } catch (e) {
    console.warn(`skipped ${e.message}`);
    // keep what this source already had, so one broken feed does not erase it
    fresh.push(...(old.news || []).filter((n) => n.source === feed.source).slice(0, PER_SOURCE));
  }
}

// one entry per link, newest first, capped
const seen = new Set();
const news = fresh
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .filter((n) => {
    if (seen.has(n.link)) return false;
    seen.add(n.link);
    return true;
  })
  .slice(0, TOTAL);

// fill in the missing pictures, newest first, a handful per run
let filled = 0;
for (const n of news) {
  if (n.image || filled >= 15) continue;
  n.image = await ogImage(n.link);
  if (n.image) filled += 1;
}
console.log(`found pictures for ${filled} headlines`);

let models = old.models || [];
try {
  models = await fetchModels();
  console.log(`Hugging Face: ${models.length} trending models`);
} catch (e) {
  console.warn(`kept the previous models: ${e.message}`);
}

const sources = {};
for (const n of news) sources[n.source] = (sources[n.source] || 0) + 1;

fs.writeFileSync(FEED, `${JSON.stringify({ updated: new Date().toISOString(), news, models, sources }, null, 0)}\n`);
console.log(`wrote ${news.length} headlines from ${Object.keys(sources).length} sources`);
