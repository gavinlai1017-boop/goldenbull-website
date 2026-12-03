import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

for (const [language, page] of [['English', 'index.html'], ['Chinese', 'zh.html']]) {
  test(`${language} static homepage embeds the official GoldenBull chart and links to the Myfxbook profile`, async () => {
    const html = await readFile(new URL(`../out/${page}`, import.meta.url), 'utf8');
    const performance = html.match(/<section id="performance"[^>]*>[\s\S]*?<\/section>/)?.[0];
    assert.ok(performance, 'Performance section missing');
    assert.match(performance, /<img\b[^>]*\bsrc="https:\/\/widgets\.myfxbook\.com\/widgets\/11928842\/large\.jpg"/);
    assert.match(performance, /href="https:\/\/www\.myfxbook\.com\/members\/GoldenBull_net\/goldenbull-net\/11928842"/);
  });
}
