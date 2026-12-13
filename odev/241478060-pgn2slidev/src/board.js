// FEN → bağımlılıksız SVG tahta. Yalnızca tam sayı koordinat ve sabit sıralama:
// aynı girdi her zaman aynı bayt dizisini üretir.
const SQ = 45;
const SIZE = SQ * 8;
const LIGHT = '#f0d9b5';
const DARK = '#b58863';
const COLORS = { G: '#15781b', R: '#c0392b', Y: '#e6a700', B: '#1f5fbf' };
// Siyah taş: dolu glif. Beyaz taş: altta beyaz dolu glif + üstte siyah boş (outline) glif.
// Segoe UI Symbol'deki dolu glifler iç çizgi içerdiği için tek başına beyaz boyanınca koyu görünür.
// FE0E (metin görünümü seçicisi) emoji görünümünü engeller.
const SOLID = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
const OUTLINE = { k: '♔', q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' };
const FONT = "'Segoe UI Symbol','DejaVu Sans','Noto Sans Symbols 2',sans-serif";

function squareXY(sq) {
  const file = sq.charCodeAt(0) - 97;
  const rank = Number(sq[1]);
  return { x: file * SQ, y: (8 - rank) * SQ };
}

function center(sq) {
  const { x, y } = squareXY(sq);
  const h = Math.floor(SQ / 2);
  return { x: x + h, y: y + h };
}

function* pieces(fen) {
  const rows = fen.split(' ')[0].split('/');
  for (let r = 0; r < 8; r++) {
    let file = 0;
    for (const ch of rows[r]) {
      if (/\d/.test(ch)) { file += Number(ch); continue; }
      yield { square: String.fromCharCode(97 + file) + (8 - r), type: ch.toLowerCase(), white: ch !== ch.toLowerCase() };
      file++;
    }
  }
}

function arrowSvg({ from, to, color }) {
  const a = center(from);
  const b = center(to);
  // ok ucu kareyi kapatmasın diye çizgiyi 12 px kısalt
  const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const ex = Math.round(b.x - ((b.x - a.x) * 12) / len);
  const ey = Math.round(b.y - ((b.y - a.y) * 12) / len);
  const c = COLORS[color] ?? COLORS.G;
  return `<line class="arrow" x1="${a.x}" y1="${a.y}" x2="${ex}" y2="${ey}" stroke="${c}" stroke-width="8" stroke-linecap="round" opacity="0.8" marker-end="url(#p2s-ah-${color in COLORS ? color : 'G'})"/>`;
}

export function renderBoard(fen, { arrows = [], marks = [], lastMove = null } = {}) {
  const out = [];
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" width="${SIZE}" height="${SIZE}" role="img" aria-label="Satranç tahtası: ${fen.split(' ')[0]}">`);
  const used = [...new Set(arrows.map((a) => (a.color in COLORS ? a.color : 'G')))].sort();
  if (used.length) {
    out.push('<defs>');
    for (const k of used) {
      out.push(`<marker id="p2s-ah-${k}" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto"><path d="M0,0 L4,2 L0,4 z" fill="${COLORS[k]}"/></marker>`);
    }
    out.push('</defs>');
  }

  // açık zemin + yalnızca koyu kareler
  out.push(`<rect width="${SIZE}" height="${SIZE}" fill="${LIGHT}"/><g fill="${DARK}">`);
  for (let r = 0; r < 8; r++) {
    for (let f = (r + 1) % 2; f < 8; f += 2) out.push(`<rect x="${f * SQ}" y="${r * SQ}" width="${SQ}" height="${SQ}"/>`);
  }
  out.push('</g>');
  if (lastMove) {
    for (const sq of [lastMove.from, lastMove.to]) {
      const { x, y } = squareXY(sq);
      out.push(`<rect class="last" x="${x}" y="${y}" width="${SQ}" height="${SQ}" fill="#f6f669" opacity="0.5"/>`);
    }
  }
  for (const m of marks) {
    const { x, y } = center(m.square);
    out.push(`<circle class="mark" cx="${x}" cy="${y}" r="20" fill="none" stroke="${COLORS[m.color] ?? COLORS.R}" stroke-width="4"/>`);
  }
  // koordinatlar
  out.push('<g font-size="9" font-family="sans-serif">');
  for (let i = 0; i < 8; i++) {
    out.push(`<text x="${i * SQ + SQ - 3}" y="${SIZE - 3}" text-anchor="end" fill="${i % 2 ? DARK : LIGHT}">${String.fromCharCode(97 + i)}</text>`);
    out.push(`<text x="3" y="${i * SQ + 11}" fill="${i % 2 ? LIGHT : DARK}">${8 - i}</text>`);
  }
  out.push('</g>');
  out.push(`<g font-size="38" text-anchor="middle" font-family="${FONT}">`);
  for (const p of pieces(fen)) {
    const { x, y } = center(p.square);
    const at = `x="${x}" y="${y + 13}"`;
    if (p.white) out.push(`<text class="piece" ${at} fill="#fff">${SOLID[p.type]}\uFE0E</text><text ${at} fill="#000">${OUTLINE[p.type]}\uFE0E</text>`);
    else out.push(`<text class="piece" ${at} fill="#1a1a1a">${SOLID[p.type]}\uFE0E</text>`);
  }
  out.push('</g>');
  for (const a of arrows) out.push(arrowSvg(a));
  out.push('</svg>');
  return out.join('');
}
