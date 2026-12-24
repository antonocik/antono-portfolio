/* A small Markdown renderer for the Notes pages: headings, paragraphs, lists,
   quotes, fenced code, rules, and the inline four (bold, italic, code, links).

   Deliberately not a full implementation: no nested lists, no tables, no HTML
   passthrough. Everything is escaped first, so a post cannot inject markup. */

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const safeUrl = (url) => (/^(https?:\/\/|mailto:|\/|\.{1,2}\/|#)/i.test(url.trim()) ? url.trim() : '#');

const inline = (text) => {
  let s = escapeHtml(text);
  s = s.replace(/`([^`]+)`/g, (_, code) => `<code>${code}</code>`);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
    const href = safeUrl(url.replace(/&amp;/g, '&'));
    const external = /^https?:/i.test(href);
    return `<a href="${escapeHtml(href)}"${external ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  s = s.replace(/(^|[\s(])_([^_\n]+)_/g, '$1<em>$2</em>');
  return s;
};

export function render(markdown) {
  const codeBlocks = [];
  const src = String(markdown)
    .replace(/\r\n/g, '\n')
    .replace(/```([\w-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
      codeBlocks.push(`<pre><code${lang ? ` class="language-${lang}"` : ''}>${escapeHtml(code.replace(/\n$/, ''))}</code></pre>`);
      return `\u0000${codeBlocks.length - 1}\u0000`;
    });

  const out = [];
  for (const chunk of src.split(/\n{2,}/)) {
    const block = chunk.trim();
    if (!block) continue;

    const code = block.match(/^\u0000(\d+)\u0000$/);
    if (code) {
      out.push(codeBlocks[Number(code[1])]);
      continue;
    }

    const heading = block.match(/^(#{1,6})\s+([\s\S]+)$/);
    if (heading) {
      const level = heading[1].length;
      out.push(`<h${level}>${inline(heading[2].replace(/\s*\n\s*/g, ' '))}</h${level}>`);
      continue;
    }

    if (/^(-{3,}|\*{3,}|_{3,})$/.test(block)) {
      out.push('<hr>');
      continue;
    }

    if (/^>/.test(block)) {
      const quoted = block
        .split('\n')
        .map((line) => line.replace(/^>\s?/, ''))
        .join(' ');
      out.push(`<blockquote><p>${inline(quoted)}</p></blockquote>`);
      continue;
    }

    if (/^([-*+]|\d+[.)])\s+/.test(block)) {
      const ordered = /^\d+[.)]\s+/.test(block);
      const items = block
        .split('\n')
        .map((line) => line.match(/^\s*(?:[-*+]|\d+[.)])\s+([\s\S]*)$/))
        .filter(Boolean)
        .map((m) => `<li>${inline(m[1])}</li>`);
      out.push(`<${ordered ? 'ol' : 'ul'}>\n${items.join('\n')}\n</${ordered ? 'ol' : 'ul'}>`);
      continue;
    }

    out.push(`<p>${inline(block.replace(/\s*\n\s*/g, ' '))}</p>`);
  }

  return out.join('\n');
}

/* Front matter: a short block of "key: value" lines between two --- fences. */
export function frontMatter(source) {
  const match = String(source).match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return { data: {}, body: String(source) };
  const data = {};
  for (const line of match[1].split('\n')) {
    const at = line.indexOf(':');
    if (at < 1) continue;
    data[line.slice(0, at).trim()] = line
      .slice(at + 1)
      .trim()
      .replace(/^["']|["']$/g, '');
  }
  return { data, body: String(source).slice(match[0].length) };
}

export const readingTime = (text) => Math.max(1, Math.round(String(text).split(/\s+/).length / 200));
