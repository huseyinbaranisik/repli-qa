// README figürleri için gerçek ekran görüntüleri (Edge headless, DevTools protokolü).
// Önce `npm run build` ve `npm run serve`. Kullanım: node tools/ekran.mjs
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const EDGE = process.env.EDGE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const SITE = process.env.SITE ?? 'http://127.0.0.1:4177';
const PORT = 9333;
const OUT = resolve('docs/kaynak');
const READY_SITE = "!!document.querySelector('.mv .tag')"; // motor puanları geldi
const READY_SLIDE = "[...document.querySelectorAll('.slidev-page img')].some((i) => i.complete && i.offsetParent)";
const SHOTS = [
  ['site-acilis.png', '/?q=e4%20c5%20Nf3', READY_SITE],
  ['site-tuzak.png', '/?q=e4%20e5%20Bc4%20Nc6%20Qh5', READY_SITE],
  ['site-mat.png', '/?q=6k1%2F5ppp%2F8%2F8%2F8%2F8%2F5PPP%2F3R2K1%20w%20-%20-%200%201', READY_SITE],
  ['legal-10.png', '/legal/#/10', READY_SLIDE],
  ['legal-ozet.png', '/legal/#/15', READY_SLIDE],
];

mkdirSync(OUT, { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const edge = spawn(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${join(tmpdir(), 'p2s-edge-cdp')}`, 'about:blank'], { stdio: 'ignore' });

let target;
for (let i = 0; i < 60 && !target; i++) {
  await wait(250);
  target = await fetch(`http://127.0.0.1:${PORT}/json`).then((r) => r.json()).then((l) => l.find((t) => t.type === 'page')).catch(() => null);
}
if (!target) { edge.kill(); throw new Error('Edge açılmadı'); }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
const pending = new Map();
let id = 0;
ws.onmessage = ({ data }) => { const m = JSON.parse(data); pending.get(m.id)?.(m.result); pending.delete(m.id); };
const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });

await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 960, deviceScaleFactor: 1, mobile: false });
for (const [file, path, ready] of SHOTS) {
  await send('Page.navigate', { url: 'about:blank' }); // yalnızca # değişince de sayfa baştan yüklensin
  await send('Page.navigate', { url: SITE + path });
  let ok = false;
  for (let i = 0; i < 80 && !ok; i++) {
    await wait(250);
    ok = (await send('Runtime.evaluate', { expression: ready }))?.result?.value === true;
  }
  await wait(800); // slayt geçişi bitsin
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(OUT, file), Buffer.from(data, 'base64'));
  console.log(ok ? `tamam  docs/kaynak/${file}` : `HATA   ${file}: sayfa hazır olmadı`);
}
await Promise.race([send('Browser.close'), wait(2000)]);
edge.kill();
process.exit(0);
