// Konum → oynanabilecek TÜM yasal hamleler; chess.com istatistiği + motor puanıyla sıralı.
import { Chess } from 'chess.js';
import { positionKey } from './games.js';
import { MATE, scoreMoves } from './engine.js';

const isMate = (s) => Math.abs(s) > MATE - 100;

// Küçük motor derin fedaları göremez: ustaların bu kadar kez oynadığı hamleye "hata" denmez.
const TRUSTED_GAMES = 5;

// Motorun en iyi hamlesine göre kayıp → sınıf
function grade(score, best) {
  if (isMate(score)) return score > 0 ? 'mat' : 'hata';
  if (isMate(best)) return 'kaçan-mat';
  const loss = best - score;
  if (loss >= 250) return 'hata';
  if (loss >= 120) return 'zayıf';
  return 'iyi';
}

// book:  { konum: [ad, { san: [n, beyazKazanç, siyahKazanç, örnekOyun] }] }   (games.js packIndex)
// traps: { konum: [{ san, nag, comment, title, deck, slide }] }              (traps.js trapIndex)
export function suggest(fen, { book = {}, traps = {}, scores = scoreMoves(fen) } = {}) {
  const chess = new Chess(fen);
  const white = chess.turn() === 'w';
  const key = positionKey(chess.fen());
  const [name = '', stats = {}] = book[key] ?? [];
  const lines = traps[key] ?? [];
  const legal = chess.moves({ verbose: true });
  const total = legal.reduce((s, m) => s + (stats[m.san]?.[0] ?? 0), 0);
  // Tuzak dosyasında "?" ile işaretli hamle bilinen bir hatadır; motor onu iyi sansa da ölçü alınmaz
  const blunders = new Set(lines.filter((t) => t.nag === '?' || t.nag === '??').map((t) => t.san));
  const best = Math.max(...Object.entries(scores).filter(([san]) => !blunders.has(san)).map(([, s]) => s));

  const moves = legal.map((m) => {
    const [n = 0, w = 0, b = 0, game = ''] = stats[m.san] ?? [];
    const score = scores[m.san];
    const trap = lines.find((t) => t.san === m.san) ?? null;
    let g = grade(score, best);
    if (blunders.has(m.san)) g = 'hata';
    else if (trap?.nag === '!' || trap?.nag === '!!') g = 'tuzak';
    else if (n >= TRUSTED_GAMES && !isMate(score) && g !== 'iyi') g = 'oynanan';
    return {
      san: m.san, from: m.from, to: m.to, games: n, share: total ? n / total : 0,
      win: n ? (white ? w : b) / n : 0, draw: n ? (n - w - b) / n : 0, loss: n ? (white ? b : w) / n : 0,
      game: game && `https://www.chess.com/game/${game}`,
      score, mateIn: isMate(score) ? Math.ceil((MATE - Math.abs(score)) / 2) * Math.sign(score) : 0,
      grade: g, trap,
    };
  });
  // Sıra: bilinen hatalar en sonda; mat veren, tuzağı kuran, ustaların en çok oynadığı, motor puanı, eşitlikte alfabetik
  moves.sort((a, b) => blunders.has(a.san) - blunders.has(b.san) || (b.mateIn > 0) - (a.mateIn > 0) || (b.grade === 'tuzak') - (a.grade === 'tuzak') ||
    b.games - a.games || b.score - a.score || (a.san < b.san ? -1 : 1));

  const status = chess.isCheckmate() ? 'mat' : chess.isStalemate() ? 'pat' : chess.isDraw() ? 'berabere' : chess.inCheck() ? 'şah' : '';
  return { name, total, turn: chess.turn(), status, moves };
}
