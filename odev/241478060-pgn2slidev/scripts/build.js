// Tek komut: site/ + src/ → dist/, tuzaklar/*.pgn → decks/<ad>.md → dist/<ad>/ (Slidev)
// --site: hazır slaytları yeniden derlemeden yalnızca siteyi günceller.
// Bash değil Node ile çalışır: Git Bash'in "/legal/" argümanını Windows yoluna çevirmesini önler.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileFile } from '../src/cli.js';
import { trapIndex } from '../src/traps.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => join(root, ...p);
const siteOnly = process.argv.includes('--site');
const decks = readdirSync(at('tuzaklar')).filter((f) => f.endsWith('.pgn')).sort().map((f) => f.slice(0, -4));

if (!siteOnly) rmSync(at('dist'), { recursive: true, force: true });
cpSync(at('site'), at('dist'), { recursive: true });

// Tarayıcı "chess.js" paket adını çözemez: kopyalarken göreli yola çevrilir.
mkdirSync(at('dist/src'), { recursive: true });
for (const f of ['games.js', 'engine.js', 'position.js', 'suggest.js', 'parse.js']) {
  writeFileSync(at('dist/src', f), readFileSync(at('src', f), 'utf8').replace("from 'chess.js'", "from './chess.js'"));
}
cpSync(at('node_modules/chess.js/dist/esm/chess.js'), at('dist/src/chess.js'));
cpSync(at('node_modules/chess.js/LICENSE'), at('dist/src/chess.js.LICENSE'));
const pgns = decks.map((deck) => ({ deck, pgn: readFileSync(at('tuzaklar', `${deck}.pgn`), 'utf8') }));
writeFileSync(at('dist/data/tuzaklar.json'), JSON.stringify(trapIndex(pgns)));
console.log('✓ dist/ (site)');

mkdirSync(at('decks'), { recursive: true });
for (const name of decks) {
  if (siteOnly && existsSync(at('dist', name))) continue;
  writeFileSync(at('decks', `${name}.md`), compileFile(at('tuzaklar', `${name}.pgn`)));
  execFileSync(process.execPath, [
    at('node_modules/@slidev/cli/bin/slidev.mjs'), 'build', join('decks', `${name}.md`),
    '--out', join('..', 'dist', name), '--base', `/${name}/`,
  ], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] });
  console.log(`✓ dist/${name}/`);
}
