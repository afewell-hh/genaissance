'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const roles = require('../docs/agents/roles.json');
const root = path.resolve(__dirname, '../site');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const attrs = (name, source = html) => [...source.matchAll(new RegExp('\\b' + name + '="([^"]+)"', 'g'))].map(match => match[1]);

test('the project subpath resolves assets, controls and links across the field guide', () => {
  const files = fs.readdirSync(root);
  const pages = files.filter(f => f.endsWith('.html'));
  const allowedSources = new Set([
    'https://arxiv.org/abs/2512.08296v3',
    'https://arxiv.org/abs/2503.13657v3',
    'https://www.anthropic.com/research/multi-agent-research-system',
    'https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/',
    'https://metr.org/blog/2026-02-24-uplift-update/'
  ]);
  for (const file of files.filter(f => /\.(html|css)$/.test(f))) {
    const source = read(file);
    const ids = attrs('id', source);
    assert.equal(new Set(ids).size, ids.length, file);
    const targets = [...attrs('href', source), ...attrs('src', source),
      ...['aria-controls', 'aria-labelledby', 'aria-describedby']
        .flatMap(key => attrs(key, source)).map(id => '#' + id),
      ...[...source.matchAll(/url\("([^"]+)"\)/g)].map(match => match[1])];
    for (const target of targets) {
      if (allowedSources.has(target) || /^https:\/\/github\.com\/afewell-hh\/(genaissance|bounded-agent-workflow)(\/|$)/.test(target)) continue;
      const [relative, fragment] = target.split('#');
      const name = relative.endsWith('/') ? relative + 'index.html' : relative;
      const asset = path.resolve(root, name || file);
      assert.ok(asset.startsWith(root + path.sep) && fs.statSync(asset).isFile(), target);
      if (fragment) assert.ok(attrs('id', read(name || file)).includes(fragment), target);
    }
  }
  for (const chapter of ['practice.html', 'evidence.html', 'tools.html', 'research.html', 'blog.html']) {
    assert.ok(pages.includes(chapter) && attrs('href').includes(chapter));
    assert.match(read(chapter), /href="index.html#feedback"/);
    assert.doesNotMatch(read(chapter), /<(form|script)\b/i);
  }
  for (const file of fs.readdirSync(root, {recursive: true})) {
    assert.ok(!fs.lstatSync(path.join(root, file)).isSymbolicLink(), file);
  }
});

test('each documented role has a profile with an advisory question', () => {
  const choices = attrs('data-key');
  assert.deepEqual(choices.sort(), Object.keys(roles).sort());
  const profiles = [...html.matchAll(/<article id="(role-\d+)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.equal(profiles.length, choices.length);
  for (const [,id,content] of profiles) {
    const name = content.match(/class="role-label">([^<]+)/)[1].toLowerCase();
    assert.ok(html.includes('aria-controls="' + id + '"') && Object.hasOwn(roles, name));
    assert.match(content, /<blockquote>[^<]+\?<\/blockquote>/);
  }
  assert.doesNotMatch(html, /@claude|@codex/i);
});

test('readers can find the blog, research and public feedback without an assessment', () => {
  for (const href of ['#feedback', 'research.html', 'blog.html', 'evidence.html#handoff']) {
    assert.ok(attrs('href').includes(href));
  }
  for (const page of fs.readdirSync(root).filter(p=>p.endsWith('.html'))) {
    const source = read(page);
    assert.doesNotMatch(source,/engagement\.yml|request an assessment|bring us one decision|<form\b|mailto:/i);
    assert.ok(attrs('href',source).some(h=>h.endsWith('#feedback')),page);
  }
  assert.match(html, /id="feedback"/);
  assert.match(html, /id="assessment"/); // Preserve the old fragment for bookmarks.
  assert.ok(html.includes('aria-describedby="public" href="https://github.com/afewell-hh/genaissance/issues/new?template=feedback.yml"'));
  assert.match(html, /id="public">GitHub issues are public/);
  assert.ok(fs.existsSync(path.join(root, '../.github/ISSUE_TEMPLATE/feedback.yml')));
  assert.ok(!fs.existsSync(path.join(root, '../.github/ISSUE_TEMPLATE/engagement.yml')));
});

test('Geniverse publishes one self-contained atlas with public feedback and stable exhibit links', () => {
  assert.ok(attrs('href').includes('geniverse/'));
  assert.deepEqual(fs.readdirSync(path.join(root, 'geniverse')), ['index.html']);
  const atlas = read('geniverse/index.html');
  assert.match(atlas, /rel="canonical" href="https:\/\/genaissance.ai\/geniverse\/"/);
  assert.match(atlas, /href="https:\/\/genaissance.ai\/#feedback"/);
  assert.doesNotMatch(atlas, /<script[^>]*\bsrc=|github\.com\/afewell-hh\/geniverse\b|file:\/\/|\/Users\//i);
  const ids = attrs('id', atlas);
  assert.equal(ids.length, new Set(ids).size);
  for (const dest of attrs('href', atlas).filter(h => h.startsWith('#'))) {
    assert.ok(ids.includes(dest.slice(1)), dest);
  }
  for (const exhibit of ['power', 'hardware', 'demand', 'capital', 'inference']) {
    assert.ok(ids.includes(exhibit) && attrs('href', atlas).includes('#' + exhibit));
  }
});
