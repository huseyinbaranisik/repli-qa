# SPEC: pgn2slidev

## Amaç
İki parça, ikisi de **LLM kullanmadan** ve deterministik:
1. **Konum → sonraki hamleler** (v2): Kullanıcının verdiği konumda oynanabilecek tüm yasal hamleleri, gerçek chess.com oyunlarının istatistiğiyle sıralayan statik site.
2. **PGN → Slidev** (v1): Satranç tuzağı PGN'ini sunuma (`slides.md`) çeviren derleyici. Sitedeki tuzak uyarıları bu slaytlara bağlanır.

## Sözleşme 1: konum → hamleler
- **Girdi:** FEN (eksik alanlar tamamlanır), PGN (saat etiketli chess.com biçimi dahil) ya da hamle listesi. İngilizce (`Nf3`) ve Türkçe (`Af3`) taş harfleri.
- **Çıktı:** `{ name, total, turn, status, moves[] }`. `moves` o konumdaki yasal hamlelerin **tamamıdır**, ne eksik ne fazla.
  - Her hamle: oyun sayısı, oynanma oranı, hamleyi yapan tarafa göre kazanç / beraberlik / kayıp, motor puanı, sınıf.
  - Sınıflar: `mat`, `tuzak`, `iyi`, `oynanan` (motor beğenmiyor ama en az 5 oyunda var), `zayıf`, `hata`, `kaçan-mat`.
  - Sıra: mat veren, tuzağı kuran, oyun sayısı, motor puanı, alfabetik. Tuzak dosyasında `?` / `??` olan hamle her zaman sondadır.
- **Veri:** chess.com Published-Data API, anahtarsız. 18 oyuncu, 2024/01–2024/06, blitz + rapid, iki taraf 2400+, ilk 24 yarım hamle, en az 4 oyunda görülen konumlar. Konum anahtarı FEN'in ilk 4 alanıdır.
- **Kişisel veri:** Kullanıcı adı yalnızca chess.com'a gider, indeks tarayıcıda kalır, kaydedilmez.
- **Hata:** Geçersiz hamle, olanaksız konum ve oyun bağlantısı anlaşılır Türkçe mesaj verir, tahtadaki konum bozulmaz.

## Sözleşme 2: PGN → slayt
- **Girdi:** Standart PGN (tek oyun).
  - Başlıklar: `Event` (tuzak adı), `Opening`, `ECO`, `Summary` (özet slaytı metni, isteğe bağlı), `Avoid` (kaçınma yolu, isteğe bağlı).
  - Hamle yorumu `{...}` o hamlenin slayt açıklamasıdır.
  - `[%cal Gf3e5,Rd8h4]` → ok (G/R/Y/B renk). `[%csl Re5]` → vurgulu kare. Bu etiketler açıklama metninden çıkarılır.
  - NAG / `!!`, `!`, `?`, `??`, `!?`, `?!` hamle başlığında gösterilir.
- **Çıktı:** Tek `slides.md`: kapak + yarım hamle başına 1 slayt + özet slaytı. Tahtalar base64 SVG'dir.
- **Determinizm:** Aynı PGN + aynı sürüm → bayt bayt aynı `slides.md`. Çıktıda tarih, rastgelelik veya ortam bilgisi yok.
- **Hata:** Geçersiz hamlede `PgnError` (ör. `5. hamle (beyaz) geçersiz: Nxe9`), CLI'da çıkış kodu 1.

## Kabul eşiği
- `npm test` yeşil. Özellikle:
  - Önerilen hamle listesi = chess.js'in yasal hamle listesi.
  - Veritabanındaki her hamle kendi konumunda yasal (%100).
  - Üç tuzağın hiçbirinde tuzağa düşüren hamle başta önerilmez.
  - Altın snapshot ve SHA-256 determinizm kontrolü.
- `npm run build` siteyi ve 3 sunumu `dist/` altına derler.
- Testler ağa çıkmaz. Kodda LLM çağrısı yok.

## Kapsam dışı
Resimden konum okuma, tek oyun bağlantısı açma, derin motor analizi, slaytlarda varyasyonlar, çoklu oyun içeren PGN, video çıktısı.

## Değişiklik günlüğü
- **v1 (11.12.2026):** PGN → Slidev derleyicisi, 3 tuzak, sade indeks sayfası.
- **v2 (13.12.2026):** İndeks sayfasının yerine Ödev 9 tasarımında konum → hamle sitesi, chess.com veritabanı, kullanıcının kendi oyunları.
