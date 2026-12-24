'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const roles = require('../docs/agents/roles.json');
const root = path.resolve(__dirname, '../site');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'style.css'), 'utf8');
const attrs = name => [...html.matchAll(new RegExp('\\b' + name + '="([^"]+)"', 'g'))].map(match => match[1]);

test('the project subpath resolves local assets, controls and fragment links', () => {
  const ids = attrs('id');
  assert.equal(new Set(ids).size, ids.length);
  const targets = [...attrs('href'), ...attrs('src'), ...attrs('aria-controls').map(id => '#' + id),
    ...attrs('aria-labelledby').map(id => '#' + id), ...attrs('aria-describedby').map(id => '#' + id),
    ...[...css.matchAll(/url\("([^"]+)"\)/g)].map(match => match[1])];
  for (const target of targets) {
    if (target.startsWith('#')) assert.ok(ids.includes(target.slice(1)), target);
    else if (target.startsWith('https://')) assert.ok(target.startsWith('https://github.com/afewell-hh/genaissance'), target);
    else {
      const asset = path.resolve(root, target);
      assert.ok(asset.startsWith(root + path.sep), target);
      assert.ok(fs.statSync(asset).isFile(), target);
    }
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

test('assessment links to the public form via the disclosure, with no local submission', () => {
  assert.ok(attrs('href').includes('#assessment'));
  assert.ok(html.includes('aria-describedby="public" href="https://github.com/afewell-hh/genaissance/issues/new?template=engagement.yml"'));
  assert.match(html, /id="public">GitHub issues are public/);
  assert.ok(fs.existsSync(path.join(root, '../.github/ISSUE_TEMPLATE/engagement.yml')));
  assert.doesNotMatch(html, /<form\b/i);
});
