// tools/figurler.html → docs/<ad>.png (Edge headless). Kullanım: node tools/figurler.mjs
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const EDGE = process.env.EDGE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const FIGS = [['hero', '1800,900'], ['ekranlar', '1600,620'], ['slaytlar', '1600,620'], ['test', '1600,560']];
const page = pathToFileURL(resolve('tools/figurler.html')).href;

// file:// adresinde fetch çalışmaz: test çıktısını <script> ile okunacak JS'e çevir
const txt = 'docs/kaynak/test.txt';
if (existsSync(txt)) writeFileSync('docs/kaynak/test.js', `window.TEST_CIKTISI = ${JSON.stringify(readFileSync(txt, 'utf8'))};\n`);

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
for (const [name, size] of FIGS) {
  const target = resolve('docs', `${name}.png`);
  rmSync(target, { force: true });
  spawn(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${join(tmpdir(), `p2s-fig-${name}`)}`,
    '--allow-file-access-from-files', `--window-size=${size}`, `--screenshot=${target}`, `${page}#${name}`],
  { stdio: 'ignore', detached: true }).unref();
  let t = 0;
  while (!(existsSync(target) && statSync(target).size > 0) && t < 30000) { await wait(250); t += 250; }
  const kb = existsSync(target) ? Math.round(statSync(target).size / 1024) : 0;
  console.log(kb < 15 ? `UYARI  docs/${name}.png (${kb} KB) boş olabilir` : `tamam  docs/${name}.png (${kb} KB)`);
}
