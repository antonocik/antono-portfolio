import test from 'node:test';
import assert from 'node:assert/strict';
import { render, frontMatter, readingTime } from './markdown.mjs';

test('paragraphs and inline formatting', () => {
  assert.equal(render('Hello **world**'), '<p>Hello <strong>world</strong></p>');
  assert.equal(render('A *little* `code`'), '<p>A <em>little</em> <code>code</code></p>');
  assert.equal(render('one\ntwo'), '<p>one two</p>');
});

test('headings, rules, quotes and lists', () => {
  assert.equal(render('## A heading'), '<h2>A heading</h2>');
  assert.equal(render('---'), '<hr>');
  assert.equal(render('> quoted'), '<blockquote><p>quoted</p></blockquote>');
  assert.equal(render('- one\n- two'), '<ul>\n<li>one</li>\n<li>two</li>\n</ul>');
  assert.equal(render('1. one\n2. two'), '<ol>\n<li>one</li>\n<li>two</li>\n</ol>');
});

test('links are escaped and external ones open in a new tab', () => {
  assert.equal(
    render('[site](https://example.org)'),
    '<p><a href="https://example.org" target="_blank" rel="noopener">site</a></p>',
  );
  assert.equal(render('[back](../index.html)'), '<p><a href="../index.html">back</a></p>');
  assert.match(render('[x](javascript:alert(1))'), /href="#"/);
});

test('markup in the source cannot reach the page', () => {
  const html = render('<script>alert(1)</script> and <img src=x onerror=alert(1)>');
  assert.ok(!html.includes('<script>'));
  assert.ok(!html.includes('<img'));
  assert.ok(html.includes('&lt;script&gt;'));
});

test('fenced code keeps its whitespace and is escaped', () => {
  const html = render('```js\nconst a = 1 < 2;\n```');
  assert.equal(html, '<pre><code class="language-js">const a = 1 &lt; 2;</code></pre>');
});

test('front matter is separated from the body', () => {
  const { data, body } = frontMatter('---\ntitle: Hello\ndate: 2026-12-01\n---\nThe body.');
  assert.deepEqual(data, { title: 'Hello', date: '2026-12-01' });
  assert.equal(body, 'The body.');
});

test('a post without front matter is all body', () => {
  const { data, body } = frontMatter('Just text.');
  assert.deepEqual(data, {});
  assert.equal(body, 'Just text.');
});

test('reading time never drops below a minute', () => {
  assert.equal(readingTime('one two three'), 1);
  assert.equal(readingTime(Array(401).fill('word').join(' ')), 2);
});
