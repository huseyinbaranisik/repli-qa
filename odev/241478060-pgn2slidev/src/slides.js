// Oyun modeli → Slidev slides.md. Saf fonksiyon: tarih, rastgelelik, ortam bilgisi yok.
import { renderBoard } from './board.js';

// HTML ve Vue şablon sözdizimini ({{ }}) etkisizleştir.
export function escape(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\{/g, '&#123;')
    .replace(/\}/g, '&#125;');
}

const yaml = (s) => JSON.stringify(String(s)); // JSON dizesi geçerli YAML'dır

function moveLabel(m) {
  const no = Math.ceil(m.ply / 2);
  return `${no}.${m.ply % 2 ? '' : '..'} ${m.san}${m.nag}`;
}

function moveList(moves) {
  return moves.map((m) => (m.ply % 2 ? `${Math.ceil(m.ply / 2)}. ` : '') + m.san + m.nag).join(' ');
}

// SVG, <img> içinde data URI olarak gömülür: Slidev'in sayfa CSS'i tahtaya sızmaz.
function boardImg(svg, alt) {
  return `<img src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}" alt="${escape(alt)}" width="400" height="400" style="display:block">`;
}

function boardBlock(svg, textMd, alt) {
  return [
    '<div style="display:flex;gap:2.5rem;align-items:center">',
    `<div style="flex:none">${boardImg(svg, alt)}</div>`,
    '<div style="flex:1;font-size:1.3rem;line-height:1.6">',
    '',
    textMd,
    '',
    '</div>',
    '</div>',
  ].join('\n');
}

export function toSlides(game, { source = '' } = {}) {
  const h = game.headers;
  const title = h.Event || 'Satranç Tuzağı';
  const last = game.moves.at(-1);
  const out = [];

  out.push('---');
  out.push('theme: default');
  out.push(`title: ${yaml(title)}`);
  out.push(`info: ${yaml(`pgn2slidev ile ${source || 'PGN'} dosyasından derlendi. Elle düzenlemeyin.`)}`);
  out.push('transition: slide-left');
  out.push('routerMode: hash');
  out.push('colorSchema: light');
  out.push('layout: cover');
  out.push('---');
  out.push('');
  out.push(`# ${escape(title)}`);
  out.push('');
  const sub = [h.Opening, h.ECO].filter(Boolean).map(escape).join(' · ');
  if (sub) out.push(sub, '');
  if (game.intro) out.push(`<p style="opacity:.75">${escape(game.intro)}</p>`, '');
  out.push(`<p style="opacity:.5;font-size:.8em">${game.moves.length} yarım hamle · ${escape(source || 'PGN')} → pgn2slidev</p>`);

  for (const m of game.moves) {
    const side = m.ply % 2 ? 'Beyaz' : 'Siyah';
    const badge = m.mate ? ' — Mat!' : m.check ? ' — Şah!' : '';
    const svg = renderBoard(m.fenAfter, { arrows: m.arrows, marks: m.marks, lastMove: { from: m.from, to: m.to } });
    out.push('', '---', '');
    out.push(`## ${escape(moveLabel(m))}${badge} <span style="opacity:.5;font-size:.6em">${side}</span>`);
    out.push('');
    out.push(boardBlock(svg, m.comment ? escape(m.comment) : `<span style="opacity:.5">${escape(moveLabel(m))}</span>`, `${moveLabel(m)} sonrası tahta`));
  }

  const summary = [];
  if (h.Summary) summary.push(escape(h.Summary));
  if (h.Avoid) summary.push(`**Kaçınma yolu:** ${escape(h.Avoid)}`);
  summary.push(`<small style="opacity:.6">${escape(moveList(game.moves))}</small>`);
  out.push('', '---', '');
  out.push(`## ${last.mate ? 'Mat! ' : ''}Özet: ${escape(title)}`);
  out.push('');
  out.push(boardBlock(renderBoard(last.fenAfter, { lastMove: { from: last.from, to: last.to } }), summary.join('\n\n'), 'Son konum'));
  out.push('');
  return out.join('\n');
}
