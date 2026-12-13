import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parsePgn, parseComment, PgnError } from '../src/parse.js';

const legal = readFileSync(new URL('../tuzaklar/legal.pgn', import.meta.url), 'utf8');

test('Legal tuzağı: 13 yarım hamle, son hamle mat', () => {
  const g = parsePgn(legal);
  assert.equal(g.headers.Event, 'Legal Tuzağı');
  assert.equal(g.headers.ECO, 'C41');
  assert.equal(g.moves.length, 13);
  const last = g.moves.at(-1);
  assert.equal(last.san, 'Nd5#');
  assert.equal(last.mate, true);
  assert.equal(g.moves[8].nag, '!!'); // 5. Nxe5!!
  assert.equal(g.moves[9].nag, '??'); // 5...Bxd1??
  assert.match(g.intro, /Legal de Kermeur/);
});

test('%cal / %csl etiketleri ok ve kareye dönüşür, metinden çıkar', () => {
  const c = parseComment('[%cal Gf3e5,Rd8h4] [%csl Re5] Fil f7 zayıf.');
  assert.deepEqual(c.arrows, [
    { color: 'G', from: 'f3', to: 'e5' },
    { color: 'R', from: 'd8', to: 'h4' },
  ]);
  assert.deepEqual(c.marks, [{ color: 'R', square: 'e5' }]);
  assert.equal(c.text, 'Fil f7 zayıf.');
});

test('yalnızca etiket içeren yorum boş metin bırakır', () => {
  assert.equal(parseComment('[%cal Gc4f7]').text, '');
});

test('Windows satır sonları (\\r\\n) aynı sonucu verir', () => {
  assert.deepEqual(parsePgn(legal.replace(/\n/g, '\r\n')), parsePgn(legal));
});

test('varyasyonlar ve $NAG işlenir', () => {
  const g = parsePgn('1. e4 (1. d4 d5 (1... Nf6)) e5 $2 2. Nf3 *');
  assert.deepEqual(g.moves.map((m) => m.san), ['e4', 'e5', 'Nf3']);
  assert.equal(g.moves[1].nag, '?');
});

test('geçersiz hamle numaralı Türkçe hata verir', () => {
  assert.throws(() => parsePgn('1. e4 e5 2. Nf3 Nc6 3. Nxe9'), (err) => {
    assert.ok(err instanceof PgnError);
    assert.match(err.message, /^3\. hamle \(beyaz\) geçersiz: Nxe9$/);
    return true;
  });
});

test('hamlesiz PGN hata verir', () => {
  assert.throws(() => parsePgn('[Event "x"]\n*'), PgnError);
});
