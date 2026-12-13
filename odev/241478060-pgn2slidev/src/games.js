// chess.com oyunları → "konum → oynanan hamleler" indeksi.
// Aynı kod hem veritabanını derlerken (Node) hem kullanıcının kendi oyunlarında (tarayıcı) çalışır.
import { Chess } from 'chess.js';

export const MAX_PLY = 24; // ilk 12 tam hamle: açılış ve erken oyunortası

// Aynı konuma farklı sırayla gelinse de aynı anahtar: hamle sayaçları atılır.
export const positionKey = (fen) => fen.split(' ').slice(0, 4).join(' ');

export function movesFromPgn(pgn) {
  const body = pgn.slice(pgn.lastIndexOf(']\n\n') + 1 || 0);
  return body
    .replace(/\{[^}]*\}/g, ' ')
    .split(/\s+/)
    .filter((t) => t && !/^\d+\.+$/.test(t) && !/^(1-0|0-1|1\/2-1\/2|\*|\])$/.test(t));
}

const header = (pgn, name) => pgn.match(new RegExp(`\\[${name} "([^"]*)"\\]`))?.[1] ?? '';

// ".../openings/Closed-Sicilian-Defense-Grand-Prix-Attack-3...g6-4.Bc4" → "Closed Sicilian Defense Grand Prix Attack"
export function openingName(pgn) {
  const slug = header(pgn, 'ECOUrl').split('/openings/')[1] ?? '';
  return slug.replace(/-(with-)?\d+\..*$/, '').replace(/-/g, ' ').trim();
}

// Oyunların yarısından fazlasının paylaştığı en uzun açılış adı. Alt varyantlar dağılınca ortak kök kalır:
// "Sicilian Defense Najdorf…" + "Sicilian Defense Open…" → "Sicilian Defense". Yarım ad ("Queens") yazılmaz.
const NAME_END = /^(Defense|Opening|Game|Gambit|Attack|Variation|System|Countergambit)$/;
export function commonName(names, total) {
  const counts = new Map();
  for (const [name, n] of Object.entries(names)) {
    const words = name.split(' ');
    words.forEach((word, i) => {
      if (i < words.length - 1 && !NAME_END.test(word)) return;
      const prefix = words.slice(0, i + 1).join(' ');
      counts.set(prefix, (counts.get(prefix) ?? 0) + n);
    });
  }
  return [...counts].filter(([, n]) => n * 2 > total).map(([p]) => p).sort((a, b) => b.length - a.length)[0] ?? '';
}

export function usable(game, { minElo = 0, classes = ['blitz', 'rapid', 'daily', 'bullet'] } = {}) {
  return game.rules === 'chess' && !!game.pgn && !/\[SetUp "1"\]/.test(game.pgn) &&
    classes.includes(game.time_class) &&
    Math.min(game.white.rating, game.black.rating) >= minElo;
}

// index: Map<anahtar, { names: {ad: n}, moves: {san: { n, w, b, elo, url }} }>  (w/b: beyaz/siyah kazanan sayısı)
export function addGame(index, game, maxPly = MAX_PLY) {
  const result = header(game.pgn, 'Result');
  if (!['1-0', '0-1', '1/2-1/2'].includes(result)) return false;
  const name = openingName(game.pgn);
  const elo = Math.round((game.white.rating + game.black.rating) / 2);
  const chess = new Chess();
  const seen = new Set(); // aynı oyunda tekrar eden konum iki kez sayılmasın
  for (const san of movesFromPgn(game.pgn).slice(0, maxPly)) {
    const key = positionKey(chess.fen());
    let move;
    try { move = chess.move(san); } catch { return false; }
    if (seen.has(key)) continue;
    seen.add(key);
    if (!index.has(key)) index.set(key, { names: {}, moves: {} });
    const pos = index.get(key);
    if (name) pos.names[name] = (pos.names[name] ?? 0) + 1;
    const m = (pos.moves[move.san] ??= { n: 0, w: 0, b: 0, elo: 0, url: '' });
    m.n++;
    if (result === '1-0') m.w++;
    if (result === '0-1') m.b++;
    if (elo > m.elo) { m.elo = elo; m.url = game.url; }
  }
  return true;
}

// Yayımlanan biçim: { konum: [ad, { san: [n, beyaz, siyah, örnekOyun] }] }, sıralı ve deterministik.
export function packIndex(index, { minGames = 1 } = {}) {
  const out = {};
  for (const key of [...index.keys()].sort()) {
    const { names, moves } = index.get(key);
    const total = Object.values(moves).reduce((s, m) => s + m.n, 0);
    if (total < minGames) continue;
    const list = Object.entries(moves).sort((a, b) => b[1].n - a[1].n || (a[0] < b[0] ? -1 : 1));
    out[key] = [commonName(names, total), Object.fromEntries(
      list.map(([san, m]) => [san, [m.n, m.w, m.b, m.url.replace('https://www.chess.com/game/', '')]]))];
  }
  return out;
}
