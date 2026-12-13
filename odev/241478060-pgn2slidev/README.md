<img src="docs/hero.png" alt="pgn2slidev: give it a chess position, see every next move. Left: title, short description and three pills (16,008 games, 35 tests, 0 LLM calls). Right: the site on the Sicilian Defense after 1. e4 c5 2. Nf3, with d6 as the most played reply (1,353 games) and an arrow from d7 to d6." width="100%">

<p align="center">
  <a href="#demo">Demo</a> ·
  <a href="#what-it-does">What it does</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#run-it">Run it</a> ·
  <a href="#research">Research</a> ·
  <a href="#türkçe">Türkçe</a>
</p>

**pgn2slidev** takes a chess position and shows every legal next move, ranked by what strong players chose in 16,008 real chess.com games and how those games ended. If the position belongs to a known trap, it warns you and links to a [Slidev](https://github.com/slidevjs/slidev) deck that a script compiled from the trap's PGN. The interface is in Turkish.

It is the project for the YZM301 assignment *"research tools that generate content programmatically, not generatively (like Slidev), and build something on top"*. The research is in [`ARASTIRMA.md`](ARASTIRMA.md). Nothing here is written by a language model at request time: move lists are counted, scores are computed and slides are compiled.

**Built with:** Node.js (ESM) · chess.js 1.4 · Slidev 53 · chess.com Published-Data API · plain HTML/CSS/JS · node:test.

## Demo

<p align="center"><img src="docs/ekranlar.png" alt="Fig. 1: the site in two positions. Left: the Scholar's Mate threat after 3. Qh5; the engine suggests g6, Nh6, Qf6 and Qe7, and a warning card says not to play Nf6. Right: a FEN with mate in one; Rd8# is the only highlighted move and the other 19 legal moves are outlined in red." width="100%"></p>

<p align="center"><sub><b>Fig. 1</b> · A trap warning and a mate in one, from the local build on 13 December 2026.</sub></p>

<p align="center"><img src="docs/slaytlar.png" alt="Fig. 2: two slides of the Legal trap deck. Left: 5. Nxe5!! with green arrows to f7 and a red arrow from g4 to d1. Right: the summary slide with the final mating position, the idea, how to avoid it and the full move list." width="100%"></p>

<p align="center"><sub><b>Fig. 2</b> · The deck behind the warning card, compiled from <a href="tuzaklar/legal.pgn"><code>tuzaklar/legal.pgn</code></a>.</sub></p>

## What it does

<table>
  <tr><td><b>Any position in</b></td><td>Paste a FEN, a PGN or a move list. Turkish piece letters work too (<code>e4 e5 Af3 Ac6</code>). You can also drop a <code>.pgn</code> file or move the pieces on the board by click or drag.</td></tr>
  <tr><td><b>Every next move out</b></td><td>The most played moves get a row with the number of games, the share and a win / draw / loss bar for the side that moves. All other legal moves are listed below, outlined green, yellow or red.</td></tr>
  <tr><td><b>Real chess.com data</b></td><td>9,339 positions from the blitz and rapid games of 18 strong players, January to June 2024, both sides rated 2400+. The last move in the line links to an example game.</td></tr>
  <tr><td><b>Your own games</b></td><td>Type a chess.com username: the browser downloads the latest games (200 at most), lists them, and lets you switch the statistics from "Ustalar" to your own.</td></tr>
  <tr><td><b>Positions nobody played</b></td><td>A small engine scores every legal move in a Web Worker, so positions outside the database still get an answer. It finds mates in one and hanging pieces.</td></tr>
  <tr><td><b>Trap warnings</b></td><td>Legal, Scholar's Mate and Blackburne–Shilling. The card names the losing move, explains the idea and opens the matching slide.</td></tr>
  <tr><td><b>PGN → Slidev decks</b></td><td>One command turns a PGN into a deck: cover, one slide per half-move with an SVG board, and a summary. <code>[%cal]</code> and <code>[%csl]</code> tags become arrows and circles.</td></tr>
  <tr><td><b>Shareable and static</b></td><td>The position is kept in <code>?q=</code>, so a link opens the same board. There is no server code and no API key.</td></tr>
</table>

## How it works

```
chess.com API ─► tools/veritabani.mjs ─► site/data/acilis.json ─┐
                     (src/games.js counts)                      │
tuzaklar/*.pgn ─► src/traps.js ─► dist/data/tuzaklar.json ──────┼─► src/suggest.js ─► move list in the browser
       │                                                        │
       │                     src/engine.js (Web Worker) ────────┘
       └─► parse.js ─► board.js ─► slides.js ─► slidev build ─► dist/legal/ …
```

| File / Folder | Role |
|---|---|
| [`src/position.js`](src/position.js) | FEN, PGN or move list → starting position and moves, with numbered Turkish error messages. |
| [`src/games.js`](src/games.js) | Games → "position → played moves" index. The same file builds the database in Node and your own index in the browser. |
| [`src/engine.js`](src/engine.js) | Small deterministic engine: negamax with captures searched to the end. |
| [`src/suggest.js`](src/suggest.js) | Merges game counts, engine scores and trap data into one ranked list. |
| [`src/traps.js`](src/traps.js) | Trap PGNs → warning cards. |
| [`src/parse.js`](src/parse.js) · [`src/board.js`](src/board.js) · [`src/slides.js`](src/slides.js) · [`src/cli.js`](src/cli.js) | PGN → Slidev Markdown. |
| [`site/`](site/) | The page itself and the built database. |
| [`tools/veritabani.mjs`](tools/veritabani.mjs) | Downloads the games and writes `site/data/acilis.json`. |
| [`scripts/build.js`](scripts/build.js) | Site and all decks → `dist/`. |
| [`test/`](test/) | 35 `node:test` checks and a golden snapshot of the Legal deck. |
| [`SPEC.md`](SPEC.md) · [`docs/PLAN.md`](docs/PLAN.md) | The contract, and the plan of the first version. |

### Why this way?

| Decision | Why |
|---|---|
| Build our own opening index | The chess.com API gives whole games by player and month. It has no "which moves were played here" endpoint. |
| Key positions without move counters | `1. d4 d5 2. c4` and `1. c4 d5 2. d4` reach the same board, so their games are counted together. |
| Trap files override the engine | The engine looks only a few half-moves ahead. It scores Legal's 5. Nxe5!! as losing the queen, and would recommend taking it. |
| "riskli" instead of "hata" for moves played 5+ times | If 2400+ players keep choosing a move, a small engine should not call it a mistake. |
| Engine in a Web Worker | A position can take about two seconds. The board stays usable and game statistics appear first. |
| Pin chess.js to 1.4.0 | The engine uses its internal move functions for speed, and those can change in any release. |
| Board in the slides as an `<img>` with a base64 SVG | Inline SVG picked up Slidev's page CSS and the pieces came out the wrong size. |

<p align="center"><img src="docs/test.png" alt="Fig. 3: real output of npm test on 13 December 2026: the last nine passing checks and the totals, tests 35, pass 35, fail 0." width="100%"></p>

<p align="center"><sub><b>Fig. 3</b> · Real <code>npm test</code> output on Windows 11, Node 26, 13 December 2026. One check replays all 9,339 database positions and confirms that every stored move is legal. Full log: <a href="docs/kaynak/test.txt"><code>docs/kaynak/test.txt</code></a>.</sub></p>

## Course requirements

| Requirement | Where |
|---|---|
| Research programmatic (non-generative) content tools, like Slidev | [`ARASTIRMA.md`](ARASTIRMA.md): 29 repositories in five groups, stars and licenses checked with `gh api` on 11.12.2026 |
| Build something on top of one of them | Data → Markdown layer in front of Slidev, plus the position explorer that links into the decks |
| Content is not generated by an LLM at request time | No model call anywhere; the only network request of the page is to the chess.com API, when you enter a username |
| Think before coding (`SPEC.md`) | [`SPEC.md`](SPEC.md) with the input/output contract and acceptance checks |
| Eval-first: done only with tests | `npm test`, Fig. 3 |
| AI agent declaration | [below](#ai-agent-declaration) |

## Run it

Node 20 or newer.

```bash
npm install
```

```bash
npm test
```

Build the site and the three decks into `dist/`:

```bash
npm run build
```

Serve it and open `http://127.0.0.1:4177/`:

```bash
npm run serve
```

After changing only the site, skip the slow deck build:

```bash
npm run site
```

Compile a single PGN into slides:

```bash
node src/cli.js tuzaklar/legal.pgn -o decks/legal.md
```

> [!NOTE]
> The database is already in the repository. `npm run data` downloads the games again (a few minutes, no key needed) and rewrites it. Players, months and the rating limit are at the top of [`tools/veritabani.mjs`](tools/veritabani.mjs).

README figures: with the server running, `node tools/ekran.mjs` takes the screenshots and `node tools/figurler.mjs` draws `docs/*.png` (both need Microsoft Edge).

## Known limits

- The engine is small. It sees short tactics, not long plans, and its score does not replace Stockfish.
- The database covers the first 12 moves, 18 players and six months. Beginner mistakes rarely appear in it, so those positions rely on the engine and the trap files.
- Opening names come from chess.com and are in English.
- Positions cannot be read from a picture, and a chess.com game link cannot be opened directly because the API has no single-game endpoint. Paste the PGN or use the username form.
- Slides use the main line only, one game per PGN, from the normal starting position.
- Pieces are Unicode glyphs, so their look depends on fonts. Checked on Windows only.
- Not deployed; `dist/` works at the root of any static host.

## Research

[`ARASTIRMA.md`](ARASTIRMA.md) (Turkish) compares 29 programmatic content tools: slides (Slidev, reveal.js, Marp, PptxGenJS), video (Remotion, Manim, Motion Canvas, Revideo), diagrams (Mermaid, D2, PlantUML, Kroki, Excalidraw), documents (Typst, Pandoc, Quarto, Hugo, Vega-Lite) and images/terminal (Satori, Carbon, ray.so, Shields.io, VHS, asciinema and others), with what each produces, input format, how it works, license, stars, strengths and weaknesses.

## AI agent declaration

Claude Code (Claude Opus 5.5) wrote most of the code, the research table and this README, under my direction. I chose the project, rejected the first plain site and asked for my earlier design with a position explorer on chess.com data. Errors the agent made, which were caught and fixed during the work:

1. **Recommended the losing move.** After Legal's 5. Nxe5 the site put 5... Bxd1, the move that gets mated, at the top. A browser check showed it; moves marked `??` in a trap file now always go last, and a test covers all three traps.
2. **chess.com games did not open.** The parser rejected `1... c5`, the form chess.com writes. After the fix, 1,028 of 1,029 real games load; the other one has no moves.
3. **Common openings had no name.** The Sicilian, with 2,254 games, was shown as out of book because no single variation had a majority. The name is now the part most games share.
4. **Wrong piece colours and broken boards in the slides.** White pieces looked black, and Slidev's CSS distorted the first SVG boards. Screenshots showed both.
5. **Infinite loop risk in the parser.** An unclosed `{` inside `( )` could restart the loop. It now throws a clear `PgnError`.

## Credits

- [Slidev](https://github.com/slidevjs/slidev) (MIT) renders the decks.
- [chess.js](https://github.com/jhlywa/chess.js) (BSD-2-Clause) checks the moves.
- Game data: [chess.com Published-Data API](https://www.chess.com/news/view/published-data-api). This project is not affiliated with chess.com.
- The `[%cal]` / `[%csl]` annotation format is the one [lichess](https://lichess.org) exports.
- The traps are classic, public-domain opening lines.

---

## Türkçe

**pgn2slidev**'e bir satranç konumu verirsin, oynanabilecek bütün yasal hamleleri gösterir. Sıralama, güçlü oyuncuların 16.008 gerçek chess.com oyununda ne oynadığına ve oyunların nasıl bittiğine göredir. Konum bilinen bir tuzaksa uyarır ve tuzağın PGN'inden derlenmiş [Slidev](https://github.com/slidevjs/slidev) sunumuna bağlantı verir.

YZM301'deki *"generative değil, programatik içerik üreten repoları araştır (Slidev gibi) ve üstüne katarak proje oluştur"* ödevinin projesidir. Araştırma [`ARASTIRMA.md`](ARASTIRMA.md) dosyasında. Hiçbir şey soru anında dil modeliyle yazılmaz: Hamleler sayılır, puanlar hesaplanır, slaytlar derlenir.

**Teknoloji:** Node.js (ESM) · chess.js 1.4 · Slidev 53 · chess.com Published-Data API · sade HTML/CSS/JS · node:test.

### Demo

Şekil 1: Çoban matı tehdidinde tuzak uyarısı ve tek hamlede mat. Şekil 2: Legal tuzağının PGN'den derlenen slaytları. Şekil 3: gerçek `npm test` çıktısı, 35/35 geçti.

### Neler yapıyor

<table>
  <tr><td><b>Konumu ver</b></td><td>FEN, PGN ya da hamle listesi yapıştır. Türkçe taş harfleri de olur (<code>e4 e5 Af3 Ac6</code>). <code>.pgn</code> dosyası bırakabilir ya da taşları tahtada oynatabilirsin.</td></tr>
  <tr><td><b>Sonraki hamleleri gör</b></td><td>En çok oynananlar oyun sayısı, oynanma oranı ve kazanç / beraberlik / kayıp çubuğuyla gelir. Kalan tüm yasal hamleler altta yeşil, sarı ya da kırmızı çerçeveyle durur.</td></tr>
  <tr><td><b>Gerçek chess.com verisi</b></td><td>18 güçlü oyuncunun Ocak–Haziran 2024 blitz ve rapid oyunlarından 9.339 konum, iki taraf da 2400+.</td></tr>
  <tr><td><b>Kendi oyunların</b></td><td>chess.com kullanıcı adını yaz: Son oyunların (en çok 200) tarayıcıya iner, listelenir ve istatistikleri kendi oyunlarına çevirebilirsin.</td></tr>
  <tr><td><b>Oynanmamış konumlar</b></td><td>Küçük bir motor her yasal hamleyi puanlar, veritabanında olmayan konum da cevapsız kalmaz.</td></tr>
  <tr><td><b>Tuzak uyarısı</b></td><td>Legal, Çoban Matı ve Blackburne–Shilling. Kaybettiren hamleyi söyler, fikri anlatır, ilgili slaytı açar.</td></tr>
  <tr><td><b>PGN → Slidev</b></td><td>Tek komutla kapak, yarım hamle başına bir slayt ve özet.</td></tr>
  <tr><td><b>Paylaşılabilir, statik</b></td><td>Konum <code>?q=</code> içinde durur, bağlantı aynı tahtayı açar. Sunucu kodu ve API anahtarı yok.</td></tr>
</table>

### Nasıl çalışıyor

`tools/veritabani.mjs` oyunları chess.com'dan indirir, `src/games.js` her konumda ne oynandığını sayar. Tarayıcıda `src/position.js` girişi okur, `src/engine.js` hamleleri puanlar, `src/suggest.js` sayıları, puanları ve tuzakları tek listede birleştirir. Slaytlar `parse.js` → `board.js` → `slides.js` → `slidev build` hattından çıkar.

| Karar | Neden |
|---|---|
| Kendi açılış indeksimiz | chess.com API'si oyunları oyuncu ve aya göre verir, "bu konumda ne oynandı" sorusuna cevap vermez. |
| Konum anahtarında hamle sayacı yok | Farklı sırayla aynı konuma gelen oyunlar birlikte sayılır. |
| Tuzak dosyası motordan üstün | Motor birkaç yarım hamle ilerisini görür, Legal'in 5. Axe5!! fedasını vezir kaybı sanır. |
| 5+ kez oynanan hamleye "hata" değil "riskli" | 2400+ oyuncuların seçtiği hamleye küçük bir motor hata dememeli. |
| Motor Web Worker'da | Bir konum iki saniye kadar sürebilir, tahta bu arada donmaz. |
| chess.js 1.4.0'a sabit | Motor hız için kütüphanenin iç fonksiyonlarını kullanıyor, bunlar her sürümde değişebilir. |

### Ders kriterleri

| Kriter | Nerede |
|---|---|
| Programatik içerik araçlarını araştırma | [`ARASTIRMA.md`](ARASTIRMA.md): 29 repo, yıldız ve lisanslar 11.12.2026'da `gh api` ile doğrulandı |
| Birinin üstüne proje kurma | Slidev'in önüne veri → Markdown katmanı ve slaytlara bağlanan konum gezgini |
| İçerik soru anında LLM ile üretilmez | Model çağrısı yok; sayfa yalnızca kullanıcı adı yazılınca chess.com API'sine istek atar |
| Kodlamadan önce düşün | [`SPEC.md`](SPEC.md) |
| Eval-first | `npm test`, 35 kontrol |

### Çalıştırma

Node 20+. Sırayla `npm install`, `npm test`, `npm run build`, `npm run serve`, sonra `http://127.0.0.1:4177/`. Yalnızca site değiştiyse `npm run site` yeter. `npm run data` veritabanını chess.com'dan yeniden derler, anahtar gerekmez.

### Bilinen sınırlar

- Motor küçük: kısa taktikleri görür, uzun planları görmez, Stockfish'in yerini tutmaz.
- Veritabanı ilk 12 hamleyi, 18 oyuncuyu ve altı ayı kapsar. Acemi hataları orada pek geçmez, o konumlarda motor ve tuzak dosyaları konuşur.
- Açılış adları chess.com'dan geldiği için İngilizcedir.
- Resimden konum okunmaz. Tek oyun bağlantısı da açılamaz, çünkü API tek oyun vermez: PGN'i yapıştır ya da kullanıcı adını yaz.
- Slaytlar yalnızca ana hattı gösterir, PGN başına bir oyun.
- Taşlar Unicode glif, görünüm fonta bağlı. Yalnızca Windows'ta denendi.
- Canlı yayında değil, `dist/` her statik hostun kök dizininde çalışır.

### AI Ajan Beyanı

Kodun, araştırma tablosunun ve bu README'nin çoğunu benim yönlendirmemle Claude Code (Claude Opus 5.5) yazdı. Projeyi ben seçtim, ilk sade siteyi beğenmeyip eski tasarımımı ve chess.com verili konum gezginini istedim. Ajanın yaptığı ve çalışma sırasında yakalanıp düzeltilen hatalar:

1. **Kaybettiren hamleyi önerdi:** Legal'de 5. Axe5'ten sonra mat yediren 5... Fxd1 en üstte çıkıyordu. Tarayıcı denemesinde görüldü. Tuzak dosyasında `??` olan hamle artık hep en sonda, üç tuzağı da kontrol eden bir test var.
2. **chess.com oyunları açılmadı:** Ayrıştırıcı chess.com'un `1... c5` yazımını reddediyordu. Düzeltmeden sonra 1.029 gerçek oyunun 1.028'i açılıyor, kalan birinde hiç hamle yok.
3. **Bilinen açılışlar adsızdı:** 2.254 oyunda görülen Sicilya "kitap dışı" yazıyordu, çünkü tek bir varyant çoğunlukta değildi. Artık oyunların çoğunun paylaştığı ortak ad yazılıyor.
4. **Slaytlarda yanlış taş rengi ve bozuk tahta:** Beyaz taşlar siyah görünüyor, Slidev'in CSS'i SVG'yi bozuyordu. İkisi de ekran görüntüsünde fark edildi.
5. **Ayrıştırıcıda sonsuz döngü riski:** Kapanmamış `{` döngüyü başa sarabiliyordu. Artık açık bir `PgnError` veriyor.

### Emeği geçenler

- [Slidev](https://github.com/slidevjs/slidev) (MIT), [chess.js](https://github.com/jhlywa/chess.js) (BSD-2-Clause).
- Oyun verisi: [chess.com Published-Data API](https://www.chess.com/news/view/published-data-api). Bu proje chess.com ile bağlantılı değildir.
- `[%cal]` / `[%csl]` biçimi [lichess](https://lichess.org) dışa aktarımından.
- Tuzaklar herkese açık klasik açılış hatlarıdır.
