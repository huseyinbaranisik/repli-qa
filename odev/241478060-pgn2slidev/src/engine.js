// Küçük deterministik satranç motoru: her yasal hamleyi puanlar (santipiyon, hamleyi yapanın gözünden).
// Amaç güçlü oynamak değil, bariz hataları ve kısa matları yakalamak: 3 yarım hamle + taş alışları.
// Hız için chess.js 1.4.0'ın iç yöntemlerini kullanır; bu yüzden sürüm package.json'da sabittir.
import { Chess } from 'chess.js';

const VALUE = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
export const MATE = 100000;
const CENTER = [0, 1, 2, 3, 3, 2, 1, 0];

// Malzeme + sade konum bilgisi (merkez, gelişim, piyon ilerlemesi); beyazın gözünden.
function evaluate(chess) {
  const board = chess._board; // 0x88 dizi: 0 = a8
  let score = 0;
  for (let i = 0; i < 128; i++) {
    if (i & 0x88) { i += 7; continue; }
    const p = board[i];
    if (!p) continue;
    const file = i & 7;
    const row = i >> 4;
    const advance = p.color === 'w' ? 7 - row : row; // 0 = kendi son yatayı
    const mid = CENTER[file] + CENTER[row];
    let v = VALUE[p.type];
    if (p.type === 'p') v += advance * 4 + (CENTER[file] === 3 ? advance * 5 : 0);
    else if (p.type === 'n') v += mid * 8 - 24;
    else if (p.type === 'b') v += mid * 4 - (advance === 0 ? 14 : 0);
    else if (p.type === 'q') v += mid;
    else if (p.type === 'k') v += advance === 0 ? (file === 6 || file === 2 ? 30 : 0) : -advance * 12;
    score += p.color === 'w' ? v : -v;
  }
  return score;
}

const gain = (m) => (m.captured ? VALUE[m.captured] * 10 - VALUE[m.piece] : 0) + (m.promotion ? VALUE[m.promotion] : 0);
const ordered = (moves) => moves.sort((a, b) => gain(b) - gain(a));

function quiesce(c, alpha, beta, left) {
  const stand = c._turn === 'w' ? evaluate(c) : -evaluate(c);
  if (stand >= beta || left === 0) return stand;
  if (stand > alpha) alpha = stand;
  let best = stand;
  for (const m of ordered(c._moves({ legal: false }).filter((x) => x.captured || x.promotion))) {
    const us = c._turn;
    c._makeMove(m);
    if (c._isKingAttacked(us)) { c._undoMove(); continue; }
    const s = -quiesce(c, -beta, -alpha, left - 1);
    c._undoMove();
    if (s > best) best = s;
    if (s > alpha) alpha = s;
    if (alpha >= beta) break;
  }
  return best;
}

function search(c, depth, alpha, beta, ply) {
  if (depth === 0) {
    if (!c.inCheck()) return quiesce(c, alpha, beta, 6);
    // şah altında duruş puanı yanıltır: yasal hamle yoksa mat
    if (c._moves().length === 0) return -MATE + ply;
    return quiesce(c, alpha, beta, 6);
  }
  const moves = ordered(c._moves());
  if (moves.length === 0) return c.inCheck() ? -MATE + ply : 0;
  let best = -Infinity;
  for (const m of moves) {
    c._makeMove(m);
    const s = -search(c, depth - 1, -beta, -alpha, ply + 1);
    c._undoMove();
    if (s > best) best = s;
    if (s > alpha) alpha = s;
    if (alpha >= beta) break;
  }
  return best;
}

// → { san: puan }. |puan| > MATE - 100 ise mat: kaç yarım hamlede olduğu MATE - |puan|.
export function scoreMoves(fen, depth = 2) {
  const c = new Chess(fen);
  const scores = {};
  for (const m of c.moves({ verbose: true })) {
    c.move(m.san);
    scores[m.san] = c.isDraw() ? 0 : -search(c, depth, -Infinity, Infinity, 1);
    c.undo();
  }
  return scores;
}
