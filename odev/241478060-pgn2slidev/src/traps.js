// Tuzak PGN'leri → sitedeki "bu konum bir tuzak" uyarısı ve tuzak listesi.
import { positionKey } from './games.js';
import { parsePgn } from './parse.js';

const FIRST_PLY = 4; // ilk hamleler her oyunda var, tuzak uyarısı gürültü olur

// files: [{ deck: 'legal', pgn: '...' }]
// → { list, positions: { konum: [{ san, nag, comment, title, deck, slide }] } }
export function trapIndex(files) {
  const positions = {};
  const list = [];
  for (const { deck, pgn } of files) {
    const { headers, moves } = parsePgn(pgn);
    const title = headers.Event ?? deck;
    // Listeden açılınca tuzağa düşülen "??" hamlesinden hemen önceki konum gösterilir
    const blunder = moves.findIndex((m) => m.nag === '??');
    list.push({
      deck, title, opening: headers.Opening ?? '', summary: headers.Summary ?? '', avoid: headers.Avoid ?? '',
      moves: moves.map((m) => m.san), start: Math.max(0, blunder),
    });
    for (const m of moves) {
      if (m.ply < FIRST_PLY) continue;
      (positions[positionKey(m.fenBefore)] ??= []).push({ san: m.san, nag: m.nag, comment: m.comment, title, deck, slide: m.ply + 1 });
    }
  }
  return { list, positions };
}
