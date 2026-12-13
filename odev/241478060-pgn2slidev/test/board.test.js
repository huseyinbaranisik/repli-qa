import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderBoard } from '../src/board.js';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

test('başlangıç konumunda 32 taş çizilir', () => {
  const svg = renderBoard(START);
  assert.equal(svg.match(/class="piece"/g).length, 32);
  assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>'));
});

test('aynı girdi iki çağrıda bayt bayt aynı', () => {
  const opts = { arrows: [{ from: 'f3', to: 'e5', color: 'G' }], marks: [{ square: 'e5', color: 'R' }] };
  assert.equal(renderBoard(START, opts), renderBoard(START, opts));
});

test('ok, işaretçili bir <line> üretir', () => {
  const svg = renderBoard(START, { arrows: [{ from: 'e2', to: 'e4', color: 'R' }] });
  assert.match(svg, /<line class="arrow" x1="202" y1="292"[^>]*marker-end="url\(#p2s-ah-R\)"/);
});

test('son hamle kareleri boyanır, işaretli kare halka alır', () => {
  const svg = renderBoard(START, { lastMove: { from: 'e2', to: 'e4' }, marks: [{ square: 'd5', color: 'R' }] });
  assert.equal(svg.match(/class="last"/g).length, 2);
  assert.equal(svg.match(/class="mark"/g).length, 1);
});
