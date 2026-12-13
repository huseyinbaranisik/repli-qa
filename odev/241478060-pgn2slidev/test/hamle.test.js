import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { addGame, commonName, movesFromPgn, openingName, packIndex, positionKey, usable } from '../src/games.js';
import { MATE, scoreMoves } from '../src/engine.js';
import { readPosition } from '../src/position.js';
import { suggest } from '../src/suggest.js';
import { trapIndex } from '../src/traps.js';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const db = JSON.parse(read('site/data/acilis.json'));
const traps = trapIndex(['legal', 'coban-mati', 'blackburne-shilling'].map((deck) => ({ deck, pgn: read(`tuzaklar/${deck}.pgn`) })));
const fenOf = (input) => {
  const { startFen, moves } = readPosition(input);
  const c = new Chess(startFen);
  for (const m of moves) c.move(m);
  return c.fen();
};
const game = (result, body, url = 'https://www.chess.com/game/live/1') => ({
  rules: 'chess', time_class: 'blitz', url, white: { rating: 2500 }, black: { rating: 2600 },
  pgn: `[Event "Live Chess"]\n[Result "${result}"]\n[ECOUrl "https://www.chess.com/openings/Closed-Sicilian-Defense-Grand-Prix-Attack-3...g6-4.Bc4"]\n\n${body} ${result}\n`,
});

// --- Konum girişi ---
test('konum: FEN, kısa FEN, hamle listesi ve boş giriş okunur', () => {
  assert.equal(readPosition('').moves.length, 0);
  assert.equal(readPosition('6k1/5ppp/8/8/8/8/5PPP/3R2K1').startFen, '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1');
  assert.deepEqual(readPosition('1. e4 e5 2. Nf3').moves, ['e4', 'e5', 'Nf3']);
});
test('konum: Türkçe harfli hamleler İngilizceyle aynı konumu verir', () => {
  assert.equal(fenOf('e4 e5 Fc4 Ac6 Vh5'), fenOf('e4 e5 Bc4 Nc6 Qh5'));
  assert.equal(fenOf('1.e4 e5 2.Af3 Ac6 3.Fb5 a6 4.Fxc6 dxc6 5.O-O'), fenOf('e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O'));
});
test('konum: chess.com biçimindeki tam PGN okunur ("1... c5", saat etiketleri)', () => {
  const g = game('1-0', '1. e4 {[%clk 0:03:00]} 1... c5 {[%clk 0:02:59.9]} 2. Nc3 {[%clk 0:02:58]} 2... g6 {[%clk 0:02:57]}');
  assert.deepEqual(readPosition(g.pgn).moves, ['e4', 'c5', 'Nc3', 'g6']);
  assert.deepEqual(readPosition('1.e4 1...c5').moves, ['e4', 'c5']);
});
test('konum: hatalı girişler anlaşılır mesaj verir', () => {
  assert.throws(() => readPosition('e4 e5 Ke5'), /hamle \(beyaz\) geçersiz/);
  assert.throws(() => readPosition('8/8/8/8/8/8/8/8 w - - 0 1'), /FEN okunamadı/);
  assert.throws(() => readPosition('4k3/8/8/8/8/8/4R3/4K3 w - - 0 1'), /Bu konum olamaz/);
  assert.throws(() => readPosition('https://www.chess.com/game/live/123'), /bağlantısı açılamıyor/);
});

// --- chess.com oyunları → indeks ---
test('indeks: saat etiketleri ayıklanır, açılış adı ECOUrl\'den çıkar', () => {
  const g = game('1-0', '1. e4 {[%clk 0:03:00]} 1... c5 {[%clk 0:02:59.9]} 2. Nc3 {[%clk 0:02:58]}');
  assert.deepEqual(movesFromPgn(g.pgn), ['e4', 'c5', 'Nc3']);
  assert.equal(openingName(g.pgn), 'Closed Sicilian Defense Grand Prix Attack');
});
test('indeks: sonuçlar sayılır, farklı sıradan gelen aynı konum birleşir', () => {
  const index = new Map();
  addGame(index, game('1-0', '1. d4 d5 2. c4 e6'));
  addGame(index, game('0-1', '1. c4 d5 2. d4 c6'));
  addGame(index, game('1/2-1/2', '1. d4 d5 2. c4 e6'));
  const [, stats] = packIndex(index)[positionKey(fenOf('d4 d5 c4'))];
  assert.deepEqual(stats, { e6: [2, 1, 0, 'live/1'], c6: [1, 0, 1, 'live/1'] });
});
test('indeks: alt varyantlar dağılınca ortak açılış adı kalır, yarım ad yazılmaz', () => {
  assert.equal(commonName({ 'Sicilian Defense Open': 2, 'Sicilian Defense Najdorf Variation': 2, 'French Defense': 1 }, 5), 'Sicilian Defense');
  assert.equal(commonName({ 'Queens Gambit': 1, 'Queens Pawn Opening': 1 }, 2), '');
  assert.equal(db.positions[positionKey(fenOf('e4 c5 Nf3'))][0], 'Sicilian Defense');
});
test('indeks: Chess960, düşük puan ve özel başlangıç elenir', () => {
  const g = game('1-0', '1. e4');
  assert.ok(usable(g, { minElo: 2400 }));
  assert.ok(!usable({ ...g, rules: 'chess960' }));
  assert.ok(!usable(g, { minElo: 2550 }));
  assert.ok(!usable({ ...g, pgn: `[SetUp "1"]\n${g.pgn}` }));
});
test('veritabanı: her kayıtlı hamle o konumda yasal, sayılar tutarlı', () => {
  assert.equal(Object.keys(db.positions).length, db.meta.positions);
  for (const [key, [, moves]] of Object.entries(db.positions)) {
    const legal = new Set(new Chess(`${key} 0 1`).moves());
    for (const [san, [n, w, b]] of Object.entries(moves)) {
      assert.ok(legal.has(san), `${key}: ${san}`);
      assert.ok(w + b <= n);
    }
  }
});

// --- Motor ---
test('motor: tek hamlede matı bulur', () => {
  const s = scoreMoves(fenOf('e4 e5 Bc4 Nc6 Qh5 Nf6'));
  assert.equal(s['Qxf7#'], MATE - 1);
});
test('motor: mat yiyen hamleyi görür, pat 0 puandır', () => {
  assert.ok(scoreMoves(fenOf('e4 e5 Bc4 Nc6 Qh5'))['Nf6'] < -MATE + 100);
  assert.equal(scoreMoves('7k/8/5K2/6Q1/8/8/8/8 w - - 0 1')['Qg6'], 0);
});

// --- Öneri ---
test('öneri: tüm yasal hamleler eksiksiz döner', () => {
  for (const input of ['', 'e4 c5 Nf3', 'r1bq1rk1/pp2bppp/2n1pn2/3p4/2PP4/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 9']) {
    const fen = fenOf(input);
    assert.deepEqual(suggest(fen, { book: db.positions }).moves.map((m) => m.san).sort(), new Chess(fen).moves().sort());
  }
});
test('öneri: ustaların en çok oynadığı hamle başta, oranlar hamleyi yapana göre', () => {
  const book = { [positionKey(fenOf('e4'))]: ['', { c5: [10, 2, 7, 'live/1'], e5: [4, 4, 0, 'live/2'] }] };
  const [first, second] = suggest(fenOf('e4'), { book }).moves;
  assert.equal(first.san, 'c5');
  assert.deepEqual([first.win, first.loss].map((x) => +x.toFixed(1)), [0.7, 0.2]); // sıra siyahta
  assert.equal(second.win, 0);
});
test('öneri: mat her şeyin önünde; çoban matında Nf6 hata', () => {
  assert.equal(suggest(fenOf('e4 e5 Bc4 Nc6 Qh5 Nf6'), { book: db.positions }).moves[0].mateIn, 1);
  assert.equal(suggest(fenOf('e4 e5 Bc4 Nc6 Qh5')).moves.find((m) => m.san === 'Nf6').grade, 'hata');
});
test('öneri: Legal fedasını motor göremez, tuzak dosyası düzeltir', () => {
  const fen = fenOf('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6');
  const find = (r) => r.moves.find((m) => m.san === 'Nxe5');
  assert.notEqual(find(suggest(fen)).grade, 'tuzak');
  const res = suggest(fen, { traps: traps.positions });
  assert.equal(res.moves[0].san, 'Nxe5');
  assert.equal(res.moves[0].grade, 'tuzak');
  assert.equal(res.moves[0].trap.slide, 10);
});
test('öneri: tuzağa düşüren hamle asla başta önerilmez', () => {
  for (const { moves, start, title } of traps.list) {
    const res = suggest(fenOf(moves.slice(0, start).join(' ')), { book: db.positions, traps: traps.positions });
    const bad = res.moves.findIndex((m) => m.trap?.nag.startsWith('?'));
    assert.equal(bad, res.moves.length - 1, title);
    assert.equal(res.moves[bad].grade, 'hata');
    assert.notEqual(res.moves[0].grade, 'hata', title);
  }
});
test('öneri: biten oyunda hamle yok, durum bildirilir', () => {
  const res = suggest(fenOf('f3 e5 g4 Qh4#'));
  assert.equal(res.moves.length, 0);
  assert.equal(res.status, 'mat');
});
test('öneri deterministik: aynı konum, aynı çıktı', () => {
  const fen = fenOf('d4 d5 c4');
  assert.equal(JSON.stringify(suggest(fen, { book: db.positions })), JSON.stringify(suggest(fen, { book: db.positions })));
});
