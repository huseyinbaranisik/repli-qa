import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parsePgn } from '../src/parse.js';
import { toSlides, escape } from '../src/slides.js';
import { compileFile } from '../src/cli.js';
import { fileURLToPath } from 'node:url';

const pgnPath = (n) => new URL(`../tuzaklar/${n}`, import.meta.url);
const snapDir = new URL('./__snapshots__/', import.meta.url);
const sha = (s) => createHash('sha256').update(s).digest('hex');
// Slidev slayt ayırıcısı: satırda yalnızca "---"
const slideCount = (md) => md.split('\n').filter((l) => l === '---').length - 1;

test('slayt sayısı = yarım hamle + kapak + özet', () => {
  const g = parsePgn(readFileSync(pgnPath('legal.pgn'), 'utf8'));
  assert.equal(slideCount(toSlides(g)), g.moves.length + 2);
});

test('determinizm: iki derleme bayt bayt aynı (sha256)', () => {
  for (const f of readdirSync(new URL('../tuzaklar/', import.meta.url))) {
    const p = fileURLToPath(pgnPath(f));
    assert.equal(sha(compileFile(p)), sha(compileFile(p)), f);
  }
});

test('altın snapshot: legal.pgn çıktısı kayıtlı çıktıyla aynı', () => {
  const md = toSlides(parsePgn(readFileSync(pgnPath('legal.pgn'), 'utf8')), { source: 'legal.pgn' });
  const snap = new URL('legal.md', snapDir);
  if (!existsSync(snap) || process.env.UPDATE_SNAPSHOTS) {
    mkdirSync(snapDir, { recursive: true });
    writeFileSync(snap, md);
  }
  assert.equal(md, readFileSync(snap, 'utf8'));
});

test('yorumdaki HTML ve Vue sözdizimi etkisizleşir', () => {
  assert.equal(escape('<script>{{ x }}</script> & y'), '&lt;script&gt;&#123;&#123; x &#125;&#125;&lt;/script&gt; &amp; y');
  // PGN yorumu "}" içeremez; HTML ise içerebilir
  const md = toSlides(parsePgn('1. e4 {<b>kalın</b> & <script>x</script>} e5 *'));
  assert.ok(!md.includes('<b>kalın'));
  assert.ok(!md.includes('<script>'));
  assert.ok(md.includes('&lt;b&gt;kalın&lt;/b&gt; &amp;'));
});

test('yorumsuz hamle de tahtalı slayt alır; mat başlıkta yazar', () => {
  const md = toSlides(parsePgn('1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7# 1-0'));
  assert.equal(slideCount(md), 7 + 2);
  assert.match(md, /## 4\. Qxf7# — Mat!/);
  assert.match(md, /## Mat! Özet/);
  assert.equal(md.match(/<img src="data:image\/svg\+xml;base64,/g).length, 8);
});

test('çıktıda tarih veya ortam bilgisi yok', () => {
  const md = toSlides(parsePgn(readFileSync(pgnPath('legal.pgn'), 'utf8')), { source: 'legal.pgn' });
  assert.ok(!/20\d\d-\d\d-\d\d/.test(md));
  assert.ok(!md.includes(process.cwd()));
});
