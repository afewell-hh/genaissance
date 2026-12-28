'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const site = path.resolve(__dirname, '../site');
const comment = /^https:\/\/github\.com\/afewell-hh\/genaissance\/(?:pull|issues)\/[1-9]\d*#issuecomment-[1-9]\d*$/;

// This offline check can detect stale copy. The lead verifies the linked
// reader, verdict, actual source access and reviewed revision before merging.
function checkEdition(file, html, record) {
  assert.ok(record, file + ' needs an independent editorial review. See docs/site.md');
  assert.match(record.revision, /^[0-9a-f]{40}$/);
  assert.match(record.editor, comment);
  assert.match(record.sources, comment);
  assert.notEqual(record.editor, record.sources, 'Link the separate source check');
  const digest = createHash('sha256').update(html).digest('hex');
  assert.equal(record.sha256, digest, file + ' changed since review. See docs/site.md');
}

test('each blog edition has current editorial and source records', () => {
  const reviews = require('../docs/editorial/blog.json');
  const files = fs.readdirSync(site).filter(file => /^blog(?:-.*)?\.html$/.test(file));
  assert.deepEqual(Object.keys(reviews).sort(), files.sort());
  for (const file of files) {
    checkEdition(file, fs.readFileSync(path.join(site, file)), reviews[file]);
  }
});

test('changed prose, absent evidence and reusing a single response fail the check', () => {
  const file = 'blog.html';
  const html = fs.readFileSync(path.join(site, file), 'utf8');
  const record = require('../docs/editorial/blog.json')[file];
  assert.throws(() => checkEdition(file, html.replace('</article>', '<p>New claim</p></article>'), record), /changed since review/);
  assert.throws(() => checkEdition(file, html, null), /needs an independent editorial review/);
  assert.throws(() => checkEdition(file, html, {...record, sources:record.editor}), /separate source check/);
});
