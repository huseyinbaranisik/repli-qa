// Kullanıcının yapıştırdığı metin → konum. FEN, PGN veya düz hamle listesi ("e4 e5 Af3") kabul eder.
import { Chess } from 'chess.js';
import { parsePgn, PgnError } from './parse.js';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const TR = { Ş: 'K', V: 'Q', K: 'R', F: 'B', A: 'N' };
// Türkçe harfli hamle: Af3 → Nf3, Vxf7# → Qxf7#, e8=V → e8=Q
const fromTurkish = (text) => text.replace(/(^|[\s.=])([ŞVKFA])(?=[a-h1-8x]|[+#\s]|$)/g, (_, pre, p) => pre + TR[p]);

function fromFen(text) {
  const parts = text.trim().split(/\s+/);
  const fen = [parts[0], parts[1] ?? 'w', parts[2] ?? '-', parts[3] ?? '-', parts[4] ?? '0', parts[5] ?? '1'].join(' ');
  let chess;
  try { chess = new Chess(fen); } catch {
    throw new PgnError('FEN okunamadı: 8 yatay, iki şah ve doğru taş harfleri gerekir');
  }
  const waiting = chess.turn() === 'w' ? 'b' : 'w';
  if (chess._isKingAttacked(waiting)) {
    throw new PgnError(`Bu konum olamaz: sıra ${waiting === 'w' ? 'siyahta' : 'beyazda'} ama ${waiting === 'w' ? 'beyaz' : 'siyah'} şah zaten tehdit altında`);
  }
  return { startFen: chess.fen(), moves: [] };
}

// → { startFen, moves: [san] }. Anlaşılmazsa Türkçe mesajlı PgnError.
export function readPosition(input) {
  const text = String(input ?? '').trim();
  if (!text) return { startFen: START, moves: [] };
  if (/^[1-8pnbrqkPNBRQK]+(\/[1-8pnbrqkPNBRQK]+){2,}/.test(text)) return fromFen(text);
  if (/^https?:\/\//.test(text)) throw new PgnError('Oyun bağlantısı açılamıyor: chess.com API\'si tek oyun vermiyor. PGN\'i yapıştır ya da kullanıcı adınla oyunlarını getir');
  const read = (t) => ({ startFen: START, moves: parsePgn(t).moves.map((m) => m.san) });
  try { return read(text); } catch (err) {
    const tr = fromTurkish(text);
    if (tr !== text) { try { return read(tr); } catch { /* ilk hatayı göster */ } }
    throw err instanceof PgnError ? err : new PgnError('Konum anlaşılamadı');
  }
}
