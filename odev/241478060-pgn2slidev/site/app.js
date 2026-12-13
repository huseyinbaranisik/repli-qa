import { Chess } from './src/chess.js';
import { addGame, packIndex, positionKey, usable } from './src/games.js';
import { readPosition } from './src/position.js';
import { suggest } from './src/suggest.js';

const $ = (id) => document.getElementById(id);
const FILES = 'abcdefgh';
const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
const TEXT = '︎'; // glif emoji olarak çizilmesin
const START = readPosition('').startFen;
const GRADE = { iyi: 'iyi', zayıf: 'zayıf', hata: 'hata', oynanan: 'riskli', mat: 'mat!', tuzak: 'tuzak!', 'kaçan-mat': 'matı kaçırır' };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tr = (san) => san.replace(/[KQRBN]/g, (p) => ({ K: 'Ş', Q: 'V', R: 'K', B: 'F', N: 'A' }[p]));
const pct = (x) => `%${Math.round(x * 100)}`;
const num = (n) => n.toLocaleString('tr-TR');

const state = { startFen: START, moves: [], at: 0, flipped: false, selected: null, result: null };
const books = { usta: {}, ben: null };
let source = 'usta';
let userName = '';
let traps = { list: [], positions: {} };

// --- Konum ----------------------------------------------------------------------
function replay(upTo = state.at) {
  const c = new Chess(state.startFen);
  let last = null;
  for (const san of state.moves.slice(0, upTo)) last = c.move(san);
  return { c, last };
}
function load({ startFen, moves }, at = moves.length) {
  Object.assign(state, { startFen, moves, at, selected: null });
  draw();
}
function play(san) {
  if (state.moves[state.at] !== san) state.moves = [...state.moves.slice(0, state.at), san];
  go(state.at + 1);
}
function go(at) {
  state.at = Math.max(0, Math.min(state.moves.length, at));
  state.selected = null;
  draw();
}

// --- Tahta ----------------------------------------------------------------------
const squares = {};
function buildBoard() {
  $('board').replaceChildren();
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const file = FILES[state.flipped ? 7 - f : f];
    const rank = state.flipped ? r + 1 : 8 - r;
    const el = document.createElement('div');
    el.className = `sq ${(r + f) % 2 ? 'd' : 'l'}`;
    el.dataset.sq = file + rank;
    if (f === 7) el.insertAdjacentHTML('beforeend', `<span class="coord" style="right:3px;top:1px">${rank}</span>`);
    if (r === 7) el.insertAdjacentHTML('beforeend', `<span class="coord" style="left:3px;bottom:1px">${file}</span>`);
    $('board').appendChild(el);
    squares[el.dataset.sq] = el;
  }
  $('board').insertAdjacentHTML('beforeend', '<svg viewBox="0 0 8 8" aria-hidden="true"><defs><marker id="uc" markerWidth="3" markerHeight="3" refX="1.4" refY="1.5" orient="auto"><path d="M0,0 L3,1.5 L0,3 z" fill="#4f8a34"/></marker></defs><g id="arrows"></g></svg>');
}
function clearSquares() {
  for (const el of Object.values(squares)) {
    el.classList.remove('hl', 'sel', 'can', 'full', 'check', 'trail');
    el.querySelector('.pc')?.remove();
  }
}
function putPiece(sq, type, color, mine) {
  const s = document.createElement('span');
  s.className = `pc ${color}${mine ? ' mine' : ''}`;
  s.textContent = GLYPH[type] + TEXT;
  squares[sq].appendChild(s);
}
function paint() {
  const { c, last } = replay();
  stopTour();
  clearSquares();
  for (const p of c.board().flat().filter(Boolean)) {
    putPiece(p.square, p.type, p.color, p.color === c.turn());
    if (p.type === 'k' && p.color === c.turn() && c.inCheck()) squares[p.square].classList.add('check');
  }
  if (last) { squares[last.from].classList.add('hl'); squares[last.to].classList.add('hl'); }
  if (state.selected) {
    squares[state.selected].classList.add('sel');
    for (const m of c.moves({ square: state.selected, verbose: true })) squares[m.to].classList.add('can', ...(m.captured ? ['full'] : []));
  }
}
function arrow(m) {
  if (!m) { $('arrows').innerHTML = ''; return; }
  const xy = (sq) => {
    const x = FILES.indexOf(sq[0]);
    const y = 8 - Number(sq[1]);
    return state.flipped ? [7.5 - x, 7.5 - y] : [x + 0.5, y + 0.5];
  };
  const [x1, y1] = xy(m.from);
  const [x2, y2] = xy(m.to);
  const cut = 0.2 / Math.hypot(x2 - x1, y2 - y1);
  $('arrows').innerHTML = `<line x1="${x1}" y1="${y1}" x2="${x2 - (x2 - x1) * cut}" y2="${y2 - (y2 - y1) * cut}" stroke="#4f8a34" stroke-width=".16" stroke-linecap="round" opacity=".8" marker-end="url(#uc)"/>`;
}

// Taşı tıkla-tıkla ya da sürükle-bırak
function tryMove(from, to) {
  const options = replay().c.moves({ square: from, verbose: true }).filter((m) => m.to === to);
  if (options.length === 1) play(options[0].san);
  else if (options.length > 1) {
    $('caption').textContent = 'Piyon ne olsun?';
    for (const m of options) {
      const b = document.createElement('button');
      b.textContent = { q: 'Vezir', r: 'Kale', b: 'Fil', n: 'At' }[m.promotion];
      b.onclick = () => play(m.san);
      $('caption').appendChild(b);
    }
  }
  return options.length > 0;
}
const squareAt = (e) => document.elementFromPoint(e.clientX, e.clientY)?.closest('.sq')?.dataset.sq;
let dragFrom = null;
$('board').addEventListener('pointerdown', (e) => {
  const sq = squareAt(e);
  if (tour || !sq) return;
  if (state.selected && state.selected !== sq && tryMove(state.selected, sq)) return;
  const { c } = replay();
  state.selected = c.get(sq)?.color === c.turn() && state.selected !== sq ? sq : null;
  dragFrom = state.selected;
  paint();
});
addEventListener('pointerup', (e) => {
  const sq = squareAt(e);
  if (dragFrom && sq && sq !== dragFrom) tryMove(dragFrom, sq);
  dragFrom = null;
});

// Bekleme döngüsü: Ödev 9'daki at turu (Warnsdorff kuralı)
const TOUR = (() => {
  const D = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
  const seen = new Set(['0,0']);
  const path = [[0, 0]];
  const next = ([x, y]) => D.map(([a, b]) => [x + a, y + b]).filter(([a, b]) => a >= 0 && a < 8 && b >= 0 && b < 8 && !seen.has(`${a},${b}`));
  while (path.length < 64) {
    const best = next(path.at(-1)).sort((a, b) => next(a).length - next(b).length)[0];
    if (!best) break;
    seen.add(String(best));
    path.push(best);
  }
  return path.map(([x, y]) => FILES[x] + (y + 1));
})();
let tour = null;
function startTour() {
  stopTour();
  arrow(null);
  let step = 0;
  tour = setInterval(() => {
    clearSquares();
    for (let i = 1; i <= 6 && i <= step; i++) {
      const el = squares[TOUR[(step - i) % TOUR.length]];
      el.classList.add('trail');
      el.style.setProperty('--a', (0.5 - i * 0.07).toFixed(2));
    }
    putPiece(TOUR[step % TOUR.length], 'n', 'w');
    step++;
  }, 160);
}
function stopTour() { clearInterval(tour); tour = null; }

// --- Motor: konum değişince eski hesabı bırakır -----------------------------------
const scoreCache = new Map();
let engine = null;
let engineBusy = false;
let engineFailed = false;
function askEngine(fen) {
  if (scoreCache.has(fen) || engineFailed) return;
  if (engineBusy) { engine.terminate(); engine = null; }
  if (!engine) {
    engine = new Worker('motor.js', { type: 'module' });
    engine.onmessage = ({ data }) => {
      engineBusy = false;
      scoreCache.set(data.fen, data.scores);
      if (!tour && replay().c.fen() === data.fen) showMoves();
    };
    engine.onerror = () => { engineFailed = true; showError('Motor çalışmadı; yalnızca oyun istatistikleri gösteriliyor.'); };
  }
  engineBusy = true;
  engine.postMessage(fen);
}

// --- Hamle önerileri ---------------------------------------------------------------
const scoreText = (m) => (m.mateIn ? `${m.mateIn < 0 ? '−' : ''}${Math.abs(m.mateIn)} hamlede mat` : `${m.score < 0 ? '−' : '+'}${(Math.abs(m.score) / 100).toFixed(1)}`);

function moveRow(m, ready) {
  const bar = [['w', m.win], ['d', m.draw], ['x', m.loss]].filter(([, v]) => v > 0)
    .map(([k, v]) => `<i class="${k}" style="width:${v * 100}%">${v > 0.12 ? pct(v) : ''}</i>`).join('');
  return `<button class="mv" data-san="${m.san}">
    <b>${tr(m.san)}</b>
    ${m.games ? `<span class="bar" title="Bu hamleyi oynayan taraf: kazandı / berabere / kaybetti">${bar}</span>` : `<span class="muted">${esc(m.trap?.comment || (m.mateIn > 0 ? 'Oyunu bitirir' : 'Motorun önerisi'))}</span>`}
    <small>${m.games ? `${num(m.games)} oyun · oynanma ${pct(m.share)}` : m.trap ? `${esc(m.trap.title)} hattı` : 'oyunlarda yok'}</small>
    <span class="right">${ready ? `<span class="tag g-${m.grade}">${GRADE[m.grade]}</span><br><small title="Basit motorun puanı, piyon cinsinden">${m.grade === 'tuzak' ? '' : scoreText(m)}</small>` : '<small>…</small>'}</span>
  </button>`;
}

function showMoves() {
  const { c } = replay();
  const scores = scoreCache.get(c.fen());
  const ready = !!scores;
  const res = suggest(c.fen(), { book: books[source] ?? {}, traps: traps.positions, scores: scores ?? Object.fromEntries(c.moves().map((s) => [s, 0])) });
  state.result = res;

  const white = res.turn === 'w';
  const over = { mat: `Mat: ${white ? 'siyah' : 'beyaz'} kazandı.`, pat: 'Pat: oyun berabere.', berabere: 'Oyun berabere.' }[res.status];
  const atStart = c.fen() === START;
  $('opening').textContent = atStart ? 'Başlangıç konumu' : res.name || (over ? 'Oyun bitti' : res.total ? 'Birçok açılışa çıkan konum' : 'Oyunlarda olmayan konum');
  $('status').textContent = over ?? `Sıra ${white ? 'beyazda' : 'siyahta'}${res.status === 'şah' ? ', şah altında' : ''}. ${res.moves.length} yasal hamle var; ${res.total
    ? `bu konum ${source === 'usta' ? 'usta' : esc(userName)} oyunlarında ${num(res.total)} kez görüldü.` : 'bu konum oyunlarda yok, sıralama motora göre.'}`;

  const known = res.moves.filter((m) => m.games > 0 || m.mateIn > 0 || m.grade === 'tuzak');
  // Oyunlarda olmayan konumda motorun "iyi" bulduğu hamleler öne çıkar; mat varsa yalnızca mat
  const byEngine = !res.total && ready && !known.some((m) => m.mateIn > 0);
  const main = (byEngine ? res.moves.filter((m) => m.grade === 'iyi' || m.grade === 'tuzak') : known).slice(0, 6);
  const rest = res.moves.filter((m) => !main.includes(m));
  $('moves').innerHTML = main.map((m) => moveRow(m, ready)).join('') || (over ? '' : '<p class="muted">Motor hamleleri puanlıyor…</p>');
  $('others').innerHTML = !rest.length ? '' : `<h4>Diğer yasal hamleler (${rest.length})</h4>
    <div class="all">${rest.map((m) => `<button class="${ready ? `o-${m.grade}` : ''}" data-san="${m.san}" title="${ready ? `${GRADE[m.grade]}, ${scoreText(m)}` : ''}">${tr(m.san)}</button>`).join('')}</div>
    ${ready ? '<p class="legend">Çerçeve: <span class="g-iyi">yeşil iyi</span>, <span class="g-zayıf">sarı zayıf</span>, <span class="g-hata">kırmızı hata</span>.</p>' : ''}`;
  arrow(main[0]);

  const bad = res.moves.find((m) => m.trap && m.grade === 'hata');
  const t = (bad ?? res.moves.find((m) => m.trap))?.trap;
  $('trapCard').hidden = !t;
  if (t) {
    const info = traps.list.find((x) => x.deck === t.deck);
    $('trapCard').innerHTML = `<h3>Dikkat: ${esc(t.title)}</h3>${bad ? `<p><b class="g-hata">${tr(bad.san)} oynama!</b> ${esc(t.comment)}</p>` : ''}<p>${esc(info.summary)}</p><p><b>Kaçınma yolu:</b> ${esc(info.avoid)}</p><a href="${t.deck}/#/${t.slide}" target="_blank" rel="noopener">Slaytta gör ↗</a>`;
  }
}
for (const id of ['moves', 'others']) {
  const find = (e) => state.result?.moves.find((m) => m.san === e.target.closest('[data-san]')?.dataset.san);
  $(id).addEventListener('click', (e) => { const m = find(e); if (m) play(m.san); });
  for (const type of ['pointerover', 'focusin']) $(id).addEventListener(type, (e) => { const m = find(e); if (m) arrow(m); });
}

// --- Ekranın tamamı ------------------------------------------------------------------
// Son hamlenin açıklaması: tuzak PGN'indeki yorum, yoksa kaç oyunda oynandığı
function explainLast() {
  const key = positionKey(replay(state.at - 1).c.fen());
  const san = state.moves[state.at - 1];
  const comment = traps.positions[key]?.find((t) => t.san === san)?.comment;
  if (comment) return esc(comment);
  const stat = books[source]?.[key]?.[1][san];
  if (!stat) return 'Bu hamle veritabanındaki oyunlarda yok.';
  return `${num(stat[0])} oyunda oynandı. <a href="https://www.chess.com/game/${esc(stat[3])}" target="_blank" rel="noopener">Örnek oyun ↗</a>`;
}
function draw() {
  paint();
  const { c, last } = replay();
  const [, turn, , , , firstNo] = state.startFen.split(' ');
  const shift = turn === 'b' ? 1 : 0;
  const moveNo = (i) => Number(firstNo) + Math.floor((i + shift) / 2);
  const isWhite = (i) => (i + shift) % 2 === 0;
  if (last) $('caption').innerHTML = `<span class="san">${moveNo(state.at - 1)}.${isWhite(state.at - 1) ? '' : '..'} ${tr(last.san)}</span>${explainLast()}`;
  else $('caption').textContent = 'Tahtada bir taş oyna ya da listeden bir hamle seç.';
  $('line').innerHTML = state.moves.map((s, i) => `${isWhite(i) ? `${moveNo(i)}.` : i === 0 ? `${moveNo(i)}...` : ''}<button data-i="${i + 1}" class="${i + 1 === state.at ? 'on' : ''}">${tr(s)}</button>`).join(' ');
  $('first').disabled = $('prev').disabled = state.at === 0;
  $('next').disabled = $('last').disabled = state.at === state.moves.length;
  const q = state.startFen === START ? state.moves.slice(0, state.at).join(' ') : c.fen(); // paylaşılabilir bağlantı
  history.replaceState(null, '', q ? `?q=${encodeURIComponent(q)}` : location.pathname);
  showMoves();
  askEngine(c.fen());
}
$('line').addEventListener('click', (e) => { if (e.target.dataset.i) go(Number(e.target.dataset.i)); });
$('first').onclick = () => go(0);
$('prev').onclick = () => go(state.at - 1);
$('next').onclick = () => go(state.at + 1);
$('last').onclick = () => go(state.moves.length);
$('reset').onclick = () => { $('q').value = ''; open(''); };
function setFlipped(v) { if (state.flipped !== v) { state.flipped = v; buildBoard(); } }
$('flip').onclick = () => { setFlipped(!state.flipped); draw(); };
addEventListener('keydown', (e) => {
  if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === 'ArrowLeft') go(state.at - 1);
  if (e.key === 'ArrowRight') go(state.at + 1);
});

// --- Konum girişi: yapıştır, yaz, dosya bırak -------------------------------------------
function showError(msg) { $('error').textContent = msg; $('error').hidden = !msg; }
function open(text) {
  try { load(readPosition(text)); showError(''); return true; } catch (err) { showError(err.message); return false; }
}
$('ask').addEventListener('submit', (e) => { e.preventDefault(); open($('q').value); });
$('q').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); open($('q').value); } });
addEventListener('dragover', (e) => { e.preventDefault(); document.body.classList.add('drop'); });
addEventListener('dragleave', (e) => { if (!e.relatedTarget) document.body.classList.remove('drop'); });
addEventListener('drop', async (e) => {
  e.preventDefault();
  document.body.classList.remove('drop');
  const file = e.dataTransfer.files[0];
  if (file && (file.type.startsWith('image/') || file.size > 1e6)) { showError('Resimden konum okunamıyor. FEN metni ya da .pgn dosyası bırak.'); return; }
  const text = file ? await file.text() : e.dataTransfer.getData('text');
  $('q').value = text;
  open(text);
});
for (const [label, text] of [
  ['Çoban matı tehdidi', 'e4 e5 Fc4 Ac6 Vh5'],
  ['Sicilya', 'e4 c5 Af3'],
  ['Vezir gambiti', 'd4 d5 c4'],
  ['İspanyol', 'e4 e5 Af3 Ac6 Fb5'],
  ['Oyunortası (FEN)', 'r1bq1rk1/pp2bppp/2n1pn2/3p4/2PP4/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 9'],
  ['Tek hamlede mat (FEN)', '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1'],
]) {
  const b = document.createElement('button');
  b.className = 'chip';
  b.textContent = label;
  b.onclick = () => { $('q').value = text; open(text); };
  $('chips').appendChild(b);
}

// --- chess.com kullanıcısının oyunları ----------------------------------------------------
const API = 'https://api.chess.com/pub/player/';
const WANT = 200; // tarayıcıda hızlı kalsın diye en son 200 oyun
async function getJson(url) {
  const res = await fetch(url);
  if (res.status === 404) throw new Error('Bu kullanıcı adı chess.com\'da bulunamadı.');
  if (!res.ok) throw new Error(`chess.com şu an yanıt vermiyor (HTTP ${res.status}). Biraz sonra dene.`);
  return res.json();
}
async function recentGames(name) {
  const { archives } = await getJson(`${API}${name.toLowerCase()}/games/archives`);
  const games = [];
  for (const url of archives.slice(-6).reverse()) {
    games.push(...(await getJson(url)).games.filter((g) => usable(g)).reverse());
    if (games.length >= WANT) break;
  }
  if (!games.length) throw new Error('Son aylarda standart satranç oyunu yok.');
  return games.slice(0, WANT);
}
function gameButton(g, name) {
  const white = g.white.username.toLowerCase() === name.toLowerCase();
  const [me, other] = white ? [g.white, g.black] : [g.black, g.white];
  const [cls, label] = me.result === 'win' ? ['r-win', 'Galibiyet'] : other.result === 'win' ? ['r-loss', 'Yenilgi'] : ['r-draw', 'Berabere'];
  const b = document.createElement('button');
  b.innerHTML = `<span>${white ? '♔' : '♚'}${TEXT} ${esc(other.username)} (${other.rating})</span><span class="${cls}">${label}</span>`;
  b.onclick = () => {
    setFlipped(!white);
    if (open(g.pgn)) go(Math.min(8, state.moves.length)); // açılışın içinden başla
  };
  return b;
}
$('userForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = $('user').value.trim().replace(/^@/, '');
  if (!/^[\w-]{2,30}$/.test(name)) { $('userInfo').textContent = 'Geçerli bir kullanıcı adı yaz.'; return; }
  const btn = e.target.querySelector('button');
  btn.disabled = true;
  $('games').replaceChildren();
  $('userInfo').textContent = 'Oyunlar chess.com\'dan geliyor, at bu arada tahtayı turluyor…';
  startTour();
  try {
    const games = await recentGames(name);
    const index = new Map();
    const used = games.filter((g) => addGame(index, g)).length;
    books.ben = packIndex(index);
    userName = name;
    $('userInfo').textContent = `Son ${used} oyun okundu. Bir oyun aç ya da yukarıdan ${name} istatistiklerine geç.`;
    $('games').append(...games.slice(0, 8).map((g) => gameButton(g, name)));
    setSource(source);
  } catch (err) {
    $('userInfo').textContent = err instanceof TypeError ? 'chess.com\'a ulaşılamadı. İnternet bağlantını kontrol et.' : err.message;
  } finally {
    btn.disabled = false;
    draw();
  }
});
function setSource(s) {
  source = s;
  $('toggle').hidden = !books.ben;
  $('toggle').innerHTML = [['usta', 'Ustalar'], ['ben', userName]].map(([k, t]) => `<button data-s="${k}" class="${k === source ? 'on' : ''}">${esc(t)}</button>`).join('');
}
$('toggle').addEventListener('click', (e) => { if (e.target.dataset.s) { setSource(e.target.dataset.s); draw(); } });

// --- Açılış ---------------------------------------------------------------------------------
buildBoard();
startTour();
const loadJson = async (url) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return r.json();
};
const preset = new URLSearchParams(location.search).get('q') ?? '';
const [book, trapData] = await Promise.allSettled([loadJson('data/acilis.json'), loadJson('data/tuzaklar.json')]);
if (trapData.status === 'fulfilled') traps = trapData.value;
for (const t of traps.list) {
  const row = document.createElement('div');
  row.className = 'row';
  row.innerHTML = `<button type="button"><span>${esc(t.title)}</span><span class="muted">${esc(t.opening)}</span></button><a href="${t.deck}/" target="_blank" rel="noopener">Slaytlar ↗</a>`;
  row.firstChild.onclick = () => load({ startFen: START, moves: t.moves }, t.start);
  $('traps').appendChild(row);
}
$('q').value = preset;
if (!open(preset)) load(readPosition(''));
if (book.status === 'fulfilled') {
  const { meta, positions } = book.value;
  books.usta = positions;
  $('metaGames').textContent = num(meta.games);
  $('footer').textContent = `Veri: chess.com Published-Data API. ${meta.players} güçlü oyuncunun ${meta.months.map((m) => m.split('/').reverse().join('.')).join(' – ')} arasındaki blitz ve rapid oyunları (iki taraf da ${meta.minElo}+), en az ${meta.minGames} kez görülen ${num(meta.positions)} konum. Puanlar 3 yarım hamle bakan basit bir motordan gelir, güçlü bir motorun yerini tutmaz. Bu site chess.com ile bağlantılı değildir.`;
  draw();
} else showError('Oyun veritabanı yüklenemedi; hamleler yalnızca motora göre sıralanıyor.');
