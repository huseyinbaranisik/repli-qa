// chess.com'un herkese açık API'sinden (anahtarsız) güçlü oyuncuların oyunlarını indirir ve
// site/data/acilis.json dosyasını derler. Geçmiş ayların arşivi değişmediği için çıktı tekrarlanabilir.
// Kullanım: node tools/veritabani.mjs        (indirilenler .cache/ içinde saklanır)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { addGame, packIndex, usable } from '../src/games.js';

const PLAYERS = ['hikaru', 'magnuscarlsen', 'fabianocaruana', 'nihalsarin', 'firouzja2003', 'gmwso', 'lachesisq',
  'anishgiri', 'levonaronian', 'viditchess', 'rpragchess', 'ghandeevam2003', 'polish_fighter3000', 'jospem',
  'oleksandr_bortnyk', 'danielnaroditsky', 'lyonbeast', 'penguingm1'];
const MONTHS = ['2024/01', '2024/02', '2024/03', '2024/04', '2024/05', '2024/06'];
const MIN_ELO = 2400;
const MIN_GAMES = 4;

mkdirSync('.cache', { recursive: true });
const index = new Map();
const seen = new Set();
let used = 0;
for (const p of PLAYERS) {
  let mine = 0;
  for (const m of MONTHS) {
    const file = `.cache/${p}-${m.replace('/', '-')}.json`;
    if (!existsSync(file)) {
      const res = await fetch(`https://api.chess.com/pub/player/${p}/games/${m}`, { headers: { 'User-Agent': 'opening-index-builder' } });
      if (!res.ok) throw new Error(`${p} ${m}: HTTP ${res.status}`);
      writeFileSync(file, await res.text());
    }
    for (const g of JSON.parse(readFileSync(file, 'utf8')).games ?? []) {
      if (seen.has(g.url) || !usable(g, { minElo: MIN_ELO, classes: ['blitz', 'rapid'] })) continue;
      seen.add(g.url); // iki usta birbiriyle oynadıysa oyun iki arşivde de bulunur
      if (addGame(index, g)) { used++; mine++; }
    }
  }
  console.log(`${p}: ${mine} oyun`);
}
const positions = packIndex(index, { minGames: MIN_GAMES });
const meta = { source: 'chess.com Published-Data API', games: used, positions: Object.keys(positions).length, players: PLAYERS.length, months: [MONTHS[0], MONTHS.at(-1)], minElo: MIN_ELO, minGames: MIN_GAMES };
mkdirSync('site/data', { recursive: true });
writeFileSync('site/data/acilis.json', JSON.stringify({ meta, positions }));
console.log(meta);
