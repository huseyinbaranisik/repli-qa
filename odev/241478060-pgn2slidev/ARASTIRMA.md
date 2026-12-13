# Programatik (Üretken Olmayan) İçerik Araçları: Araştırma

> **Ders:** YZM301: Yazılım Mühendisliği Gerçekleme ve Test (Dr. Nurettin Şenyer)
> **Öğrenci:** 241478060 · **Tarih:** 11 Aralık 2026
> **Görev:** "Generative değil, programatik içerik üreten GitHub repolarını araştır (Slidev gibi) ve üstüne katarak proje oluştur."

## 1. Ne arıyoruz?

**Üretken (generative)** araç: İçeriği soru anında bir model "uydurur". Aynı girdi her seferinde farklı çıktı verebilir, doğrulaması zordur.

**Programatik (deterministik)** araç: İçerik **kod, şablon veya veri** ile tanımlanır, bir derleyici/renderer onu çıktıya (sunum, video, diyagram, görsel, PDF) çevirir.
Aynı girdi → **her zaman aynı çıktı**. Bu yüzden:

- **Sürüm kontrolüne girer.** Girdi düz metindir, `git diff` ile incelenir.
- **Test edilebilir.** Snapshot testi, piksel karşılaştırması, CI'da otomatik derleme yapılabilir.
- **Ucuzdur ve hızlıdır.** API çağrısı, token maliyeti veya halüsinasyon yoktur.

Bu, Ödev 9'daki "Üretme, Seç!" ilkesinin devamıdır: Ödev 9'da LLM içerik **seçiyordu**, burada içerik hiç LLM'e dokunmadan **koddan derleniyor**.

## 2. Yöntem

- Aday listesi ders notundaki örneklerden (Slidev, Remotion, Manim, Mermaid, Typst…) ve aynı kategorideki bilinen projelerden çıkarıldı.
- Yıldız, lisans, dil ve son push tarihi **11.12.2026'da `gh api repos/<repo>` ile doğrulandı** (aşağıdaki sayılar o günün değeridir).
- Her araç beş kategoriden birine yerleştirildi: sunum, video/animasyon, diyagram, belge/dizgi, görsel/rozet/terminal.

## 3. Karşılaştırma tablosu

### 3.1 Sunum (Markdown / HTML → slayt)

| Repo | ⭐ | Lisans | Dil | Ne üretir | Girdi | Nasıl çalışır |
|---|---:|---|---|---|---|---|
| [slidevjs/slidev](https://github.com/slidevjs/slidev) | 49.8k | MIT | TS | Web tabanlı slayt, PDF/PPTX/PNG dışa aktarım | Markdown + Vue bileşenleri (`slides.md`) | Vite + Vue; Markdown'ı `---` ile bölüp her slaytı bir Vue sayfasına derler. `slidev build` statik site çıkarır. |
| [hakimel/reveal.js](https://github.com/hakimel/reveal.js) | 72.7k | MIT | JS | HTML sunum | HTML (`<section>`) veya Markdown | Tarayıcıda çalışan JS çatısı. Slaytlar DOM bölümleridir. |
| [marp-team/marp](https://github.com/marp-team/marp) (+ [marp-cli](https://github.com/marp-team/marp-cli) 4.0k) | 12.8k | MIT | TS | HTML / PDF / PPTX | Saf Markdown + front-matter | Marpit motoru Markdown'ı slayt HTML'ine, CLI ise headless Chrome ile PDF'e çevirir. |
| [gitbrent/PptxGenJS](https://github.com/gitbrent/PptxGenJS) | 6.5k | MIT | TS | Gerçek `.pptx` | JS API çağrıları | Kodla PowerPoint XML'i üretir. |

### 3.2 Video / animasyon (kod → video)

| Repo | ⭐ | Lisans | Dil | Ne üretir | Girdi | Nasıl çalışır |
|---|---:|---|---|---|---|---|
| [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | 78.9k | Özel "Remotion License"¹ | TS | MP4/WebM video | React bileşenleri | Her kare bir React render'ı. Headless Chrome kare kare ekran görüntüsü alır, ffmpeg birleştirir. |
| [3b1b/manim](https://github.com/3b1b/manim) | 97.6k | MIT | Python | Matematik animasyonu | Python `Scene` sınıfları | Cairo/OpenGL ile vektör sahneleri çizer, ffmpeg'e verir. |
| [ManimCommunity/manim](https://github.com/ManimCommunity/manim) | 43.9k | MIT | Python | Aynı (topluluk sürümü) | Python | 3b1b sürümünün belgelenmiş, test edilmiş fork'u. |
| [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) | 20.9k | MIT | TS | Animasyon / video | TS generator fonksiyonları (`yield*`) | Canvas 2D. Zaman çizelgesi kodda, editörde önizlenir. |
| [midrender/revideo](https://github.com/midrender/revideo) | 4.3k | MIT | TS | Video (API'den) | TS | Motion Canvas fork'u, sunucuda render ve şablon odaklı. |

¹ Remotion bireyler ve küçük şirketler için ücretsiz, belirli büyüklüğün üstündeki şirketler için ücretli lisans ister (GitHub'da `NOASSERTION` görünür).

### 3.3 Diyagram (metin → diyagram)

| Repo | ⭐ | Lisans | Dil | Ne üretir | Girdi | Nasıl çalışır |
|---|---:|---|---|---|---|---|
| [mermaid-js/mermaid](https://github.com/mermaid-js/mermaid) | 91.4k | MIT | TS | SVG diyagram (akış, sıra, Gantt, ER…) | Mermaid DSL | Tarayıcıda/Node'da DSL'i ayrıştırıp dagre/ELK ile yerleşim yapar. GitHub Markdown'da yerleşik. |
| [d2lang/d2](https://github.com/d2lang/d2) | 26.1k | MPL-2.0 | Go | SVG/PNG/PDF diyagram | D2 DSL | Go derleyicisi, seçilebilir yerleşim motorları (dagre, ELK, TALA). |
| [plantuml/plantuml](https://github.com/plantuml/plantuml) | 13.5k | LGPL-3.0 | Java | UML diyagramları | PlantUML DSL | Java + Graphviz. |
| [yuzutech/kroki](https://github.com/yuzutech/kroki) | 4.4k | MIT | JS/Java | Birçok DSL için tek HTTP API | URL'de sıkıştırılmış diyagram metni | Mermaid, D2, PlantUML vb. için birleşik render sunucusu. |
| [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw) | 137k | MIT | TS | El çizimi görünümlü diyagram | JSON sahne / mouse | Çoğunlukla elle çizim, ama sahne JSON'u programatik üretilebilir. |

### 3.4 Belge / dizgi / site

| Repo | ⭐ | Lisans | Dil | Ne üretir | Girdi | Nasıl çalışır |
|---|---:|---|---|---|---|---|
| [typst/typst](https://github.com/typst/typst) | 57.9k | Apache-2.0 | Rust | PDF/PNG/SVG belge | Typst işaretleme + betik | LaTeX alternatifi. Artımlı derleme, saniyeler değil milisaniyeler. |
| [jgm/pandoc](https://github.com/jgm/pandoc) | 47.3k | GPL-2.0 | Haskell | Onlarca format arası dönüşüm | Markdown, LaTeX, DOCX… | Ortak AST'ye ayrıştırır, hedef formatta yazar. |
| [quarto-dev/quarto-cli](https://github.com/quarto-dev/quarto-cli) | 6.3k | Özel (GitHub: "Other") | JS | Rapor, sunum, site | Markdown + çalıştırılabilir kod hücreleri | Kodu çalıştırıp sonuçlarını (grafik, tablo) belgeye gömer, Pandoc ile yazar. |
| [gohugoio/hugo](https://github.com/gohugoio/hugo) | 90.7k | Apache-2.0 | Go | Statik web sitesi | Markdown + Go şablonları + veri dosyaları | Şablon motoru, veri → HTML sayfa. |
| [vega/vega-lite](https://github.com/vega/vega-lite) | 5.6k | BSD-3 | TS | Grafik | JSON grafik dilbilgisi | Bildirimsel spesifikasyon → SVG/Canvas. |

### 3.5 Görsel, rozet, kod görüntüsü, terminal kaydı

| Repo | ⭐ | Lisans | Dil | Ne üretir | Girdi | Nasıl çalışır |
|---|---:|---|---|---|---|---|
| [vercel/satori](https://github.com/vercel/satori) | 14.3k | MPL-2.0 | TS | SVG (→ PNG) | JSX + CSS alt kümesi | Kendi flexbox yerleşimi (Yoga). Tarayıcı olmadan HTML benzeri şablondan görsel. OG görselleri için. |
| [vercel/og-image](https://github.com/vercel/og-image) | 4.0k | MIT | TS | Sosyal paylaşım görseli | URL parametreleri | Satori'nin öncülü, 2023'ten beri güncellenmiyor (arşiv niteliğinde). |
| [carbon-app/carbon](https://github.com/carbon-app/carbon) | 36.2k | MIT | JS | Kod ekran görüntüsü (PNG/SVG) | Kaynak kod + tema | Sözdizimi renklendirme + DOM → görsel. |
| [raycast/ray-so](https://github.com/raycast/ray-so) | 2.4k | MIT | TS | Kod görüntüsü | Kaynak kod | Carbon'un modern alternatifi (Next.js). |
| [badges/shields](https://github.com/badges/shields) | 27.5k | Apache-2.0 | JS | SVG rozet | URL (`/badge/etiket-değer-renk`) | URL'yi ayrıştırıp metin genişliğini hesaplar, SVG şablonuna yazar. |
| [anuraghazra/github-readme-stats](https://github.com/anuraghazra/github-readme-stats) | 79.8k | MIT | JS | SVG istatistik kartı | GitHub API verisi + URL parametreleri | Sunucusuz fonksiyon, veri → SVG şablonu. |
| [Platane/snk](https://github.com/Platane/snk) | 6.2k | — | TS | Katkı grafiğinde yılan animasyonu (SVG/GIF) | GitHub katkı verisi | Veri → animasyonlu SVG, GitHub Action ile. |
| [charmbracelet/vhs](https://github.com/charmbracelet/vhs) | 21.6k | MIT | Go | Terminal GIF/MP4 | `.tape` betiği | Sanal terminalde komutları sırayla oynatır, kare kare kaydeder. Tekrarlanabilir demo. |
| [asciinema/asciinema](https://github.com/asciinema/asciinema) | 18.0k | GPL-3.0 | Rust | Terminal oturum kaydı (`.cast`) | Gerçek terminal oturumu | Çıktıyı zaman damgalı metin olarak kaydeder, video değil. |
| [nbedos/termtosvg](https://github.com/nbedos/termtosvg) | 9.8k | BSD-3 | Python | Animasyonlu SVG | Terminal oturumu | Kaydı CSS animasyonlu SVG'ye çevirir. |

## 4. Güçlü ve zayıf yanlar

| Araç | Güçlü | Zayıf |
|---|---|---|
| **Slidev** | Geliştirici dostu, Markdown + Vue gücü, canlı kod, Monaco, statik site/PDF. Veriyle slayt üretmeye çok uygun (Markdown'ı bir betik yazabilir). | Node/Vite bağımlılığı ağır. PPTX çıktısı görsel (düzenlenemez). |
| **reveal.js** | En olgun, eklenti ekosistemi büyük, saf HTML. | Yazımı Slidev/Marp'a göre daha ayrıntılı. |
| **Marp** | En sade: saf Markdown, VS Code eklentisi, PDF/PPTX. | Etkileşim ve bileşen yok, yerleşim sınırlı. |
| **Remotion** | React bilen herkes video yapar, veriyle (JSON) toplu video üretimi, sunucu render. | Lisans büyük şirketlerde ücretli, render yavaş ve ffmpeg/Chrome gerektirir. |
| **Manim** | Matematik görselleştirmede eşsiz, LaTeX desteği. | Kurulum (Cairo, LaTeX, ffmpeg) zahmetli, iki sürüm karmaşası. |
| **Motion Canvas** | Zaman çizelgesi kodda, editörde anlık önizleme. | Ses/video ekosistemi Remotion'dan zayıf. |
| **Mermaid** | GitHub/GitLab/Notion'da yerleşik, sıfır kurulum. | Karmaşık diyagramlarda yerleşim kontrolü zayıf. |
| **D2** | Daha iyi yerleşim, temalar, tek Go ikilisi. | Platformlarda yerleşik değil, TALA motoru ücretli. |
| **Typst** | LaTeX'ten çok hızlı, okunabilir sözdizimi, betik dili. | Ekosistem LaTeX kadar geniş değil, dergi şablonları az. |
| **Pandoc** | Format dönüştürmede İsviçre çakısı. | Tasarım kontrolü için şablon/filtre bilgisi gerekir. |
| **Satori** | Tarayıcısız, sunucusuz ve hızlı görsel üretimi, edge'de çalışır. | CSS'in yalnızca bir alt kümesi (flexbox), grid yok. |
| **Shields.io** | Sıfır kod: URL = rozet. | Sadece rozet. |
| **VHS** | Demo GIF'leri betikten tekrarlanabilir, CI'da üretilebilir. | Sadece terminal içeriği. |

## 5. Ortak desen

Hepsi aynı boru hattını izler:

```
  veri / metin (git'te)  →  ayrıştırıcı (DSL)  →  ara model (AST / sahne / DOM)  →  renderer  →  çıktı (SVG/PDF/MP4/HTML)
```

Projelerin değeri genellikle **"veri → bu araçların girdisi"** köprüsündedir. Slidev sunum yazmayı kolaylaştırır, ama sunumu **veriden** yazan katman yoksa insan hâlâ elle yazar.
Bu ödevdeki proje tam bu köprüyü kurar (bkz. README).

## 6. Sonuç

- Ders temasına (Slidev) en yakın ve "üstüne katmaya" en elverişli araç **Slidev**: Girdisi düz Markdown olduğu için bir betik onu deterministik üretebilir, `slidev build` ile statik siteye, `slidev export` ile PDF'e dönüşür.
- Video tarafında **Remotion** en güçlü ama lisans ve render maliyeti var, **Motion Canvas / Manim** açık lisanslı alternatifler.
- Diyagram için **Mermaid** (her yerde yerleşik) ve **D2** (daha iyi yerleşim) öne çıkıyor.
- Görsel üretimde **Satori**, sunucusuz ortamda (Vercel) en pratik seçenek.
