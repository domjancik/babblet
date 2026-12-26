import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const entry = new URL('../landing/index.html', import.meta.url);
const html = () => {
  assert.ok(existsSync(entry), 'standalone landing/index.html exists');
  return readFileSync(entry, 'utf8');
};

test('landing links to the public source and both canonical setup guides', () => {
  const page = html();
  const repo = 'https://github.com/domjancik/babblet';
  for (const url of [repo, `${repo}#install-on-windows`, `${repo}/blob/main/remarkable/INSTALL.md`]) {
    assert.ok(page.includes(`href="${url}"`), `missing ${url}`);
  }
});

test('standalone local assets and section links resolve', () => {
  const page = html();
  assert.match(page, /href="#get-started"/);
  for (const [, url] of page.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (url.startsWith('https://')) continue;
    if (url.startsWith('#')) assert.ok(page.includes(`id="${url.slice(1)}"`), `missing target ${url}`);
    else {
      assert.ok(!url.startsWith('/') && !url.startsWith('..'), `asset escapes landing directory: ${url}`);
      assert.ok(existsSync(new URL(url, entry)), `missing ${url}`);
    }
  }
});
