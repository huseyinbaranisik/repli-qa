// PGN → oyun modeli. chess.js'in loadPgn'i yorumları ve %cal/%csl etiketlerini
// kaybettiği için hamle metnini kendimiz ayrıştırıp her SAN'ı chess.js ile doğruluyoruz.
import { Chess } from 'chess.js';

export class PgnError extends Error {}

const NAG_SYMBOL = { 1: '!', 2: '?', 3: '!!', 4: '??', 5: '!?', 6: '?!' };
const RESULT = /^(1-0|0-1|1\/2-1\/2|\*)$/;
const MOVE_NO = /^\d+\.+$/;
const SUFFIX = /(!!|\?\?|!\?|\?!|!|\?)$/;

function splitHeaders(text) {
  const headers = {};
  const body = [];
  for (const line of text.split('\n')) {
    const m = line.trim().match(/^\[(\w+)\s+"(.*)"\]$/);
    if (m) headers[m[1]] = m[2].replace(/\\"/g, '"');
    else body.push(line);
  }
  return { headers, movetext: body.join('\n') };
}

// Hamle metnini { type: 'san' | 'comment' | 'nag', value } dizisine çevirir.
function tokenize(movetext) {
  const tokens = [];
  let i = 0;
  let word = '';
  const flush = () => { if (word) tokens.push({ type: 'word', value: word }); word = ''; };
  while (i < movetext.length) {
    const ch = movetext[i];
    if (ch === '{') {
      flush();
      const end = movetext.indexOf('}', i);
      if (end < 0) throw new PgnError('Kapanmamış yorum: "{" için "}" yok');
      tokens.push({ type: 'comment', value: movetext.slice(i + 1, end) });
      i = end + 1;
    } else if (ch === '(') {
      flush();
      let depth = 0; // varyasyonlar kapsam dışı: iç içe parantezleri atla
      do {
        if (movetext[i] === '(') depth++;
        else if (movetext[i] === ')') depth--;
        else if (movetext[i] === '{') {
          const end = movetext.indexOf('}', i);
          if (end < 0) throw new PgnError('Kapanmamış yorum: "{" için "}" yok');
          i = end;
        }
        i++;
      } while (depth > 0 && i < movetext.length);
      if (depth > 0) throw new PgnError('Kapanmamış varyasyon: "(" için ")" yok');
    } else if (ch === ';') {
      flush();
      const end = movetext.indexOf('\n', i);
      i = end < 0 ? movetext.length : end;
    } else if (/\s/.test(ch)) {
      flush();
      i++;
    } else {
      word += ch;
      i++;
    }
  }
  flush();
  return tokens.flatMap((t) => {
    if (t.type !== 'word') return [t];
    // "1.e4" gibi bitişik numarayı ayır
    const m = t.value.match(/^(\d+\.+)([^.].*)$/);
    return m ? [{ type: 'word', value: m[1] }, { type: 'word', value: m[2] }] : [t];
  });
}

// "[%cal Gf3e5,Rd8h4] [%csl Re5] metin" → { text, arrows, marks }
export function parseComment(raw) {
  const arrows = [];
  const marks = [];
  const text = raw
    .replace(/\[%cal\s+([^\]]+)\]/g, (_, list) => {
      for (const a of list.split(',').map((s) => s.trim()).filter(Boolean)) {
        const m = a.match(/^([GRYB])([a-h][1-8])([a-h][1-8])$/);
        if (m) arrows.push({ color: m[1], from: m[2], to: m[3] });
      }
      return '';
    })
    .replace(/\[%csl\s+([^\]]+)\]/g, (_, list) => {
      for (const a of list.split(',').map((s) => s.trim()).filter(Boolean)) {
        const m = a.match(/^([GRYB])([a-h][1-8])$/);
        if (m) marks.push({ color: m[1], square: m[2] });
      }
      return '';
    })
    .replace(/\[%[^\]]*\]/g, '') // %clk, %eval gibi diğer etiketler
    .replace(/\s+/g, ' ')
    .trim();
  return { text, arrows, marks };
}

export function parsePgn(text) {
  const { headers, movetext } = splitHeaders(String(text).replace(/\r\n?/g, '\n'));
  const chess = new Chess();
  const moves = [];
  let intro = '';

  for (const tok of tokenize(movetext)) {
    const last = moves[moves.length - 1];
    if (tok.type === 'comment') {
      const c = parseComment(tok.value);
      if (!last) { intro = [intro, c.text].filter(Boolean).join(' '); continue; }
      last.comment = [last.comment, c.text].filter(Boolean).join(' ');
      last.arrows.push(...c.arrows);
      last.marks.push(...c.marks);
      continue;
    }
    const w = tok.value;
    if (MOVE_NO.test(w) || RESULT.test(w)) continue;
    if (/^\$\d+$/.test(w)) {
      if (last) last.nag = NAG_SYMBOL[w.slice(1)] ?? last.nag;
      continue;
    }
    const suffix = w.match(SUFFIX)?.[1] ?? '';
    const san = suffix ? w.slice(0, -suffix.length) : w;
    const ply = moves.length + 1;
    const fenBefore = chess.fen();
    let mv;
    try {
      mv = chess.move(san);
    } catch {
      mv = null;
    }
    if (!mv) {
      const no = Math.ceil(ply / 2);
      throw new PgnError(`${no}. hamle (${ply % 2 ? 'beyaz' : 'siyah'}) geçersiz: ${san}`);
    }
    moves.push({
      ply,
      san: mv.san,
      nag: suffix,
      comment: '',
      arrows: [],
      marks: [],
      from: mv.from,
      to: mv.to,
      fenBefore,
      fenAfter: chess.fen(),
      check: chess.inCheck(),
      mate: chess.isCheckmate(),
    });
  }
  if (moves.length === 0) throw new PgnError('PGN içinde hamle bulunamadı');
  return { headers, intro, moves };
}
