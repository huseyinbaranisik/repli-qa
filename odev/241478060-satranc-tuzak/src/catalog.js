// OTOMATİK ÜRETİLDİ: elle düzenleme. Kaynak: tools/traps.json · Üretici: npm run build
(function (g) {
  var DATA = {
    "category_keywords": {
      "hizli-matlar": [
        "hizli mat",
        "en kisa mat",
        "erken mat",
        "acemi"
      ],
      "acik-oyunlar": [
        "italyan",
        "italian",
        "giuoco",
        "iki at",
        "two knights",
        "acik oyun",
        "e4 e5",
        "philidor",
        "petrov",
        "rus savunmasi"
      ],
      "vezir-piyonu": [
        "vezir gambiti",
        "queens gambit",
        "vezir piyonu",
        "d4 d5",
        "d4 e5",
        "londra"
      ],
      "ispanyol": [
        "ispanyol",
        "ruy lopez",
        "lopez",
        "fb5",
        "bb5",
        "berlin"
      ],
      "yari-acik": [
        "sicilya",
        "sicilian",
        "caro kann",
        "caro",
        "kann",
        "e4 c5",
        "e4 c6",
        "yari acik"
      ]
    },
    "clips": [
      {
        "id": "APTAL_MATI_01",
        "category": "hizli-matlar",
        "title": "Aptal Matı (Fool's Mate)",
        "summary": "Beyaz f ve g piyonlarını açarsa siyah vezir h4'ten 2. hamlede mat eder.",
        "keywords": [
          "aptal mati",
          "aptal",
          "fools mate",
          "fool mate",
          "fool",
          "en hizli mat",
          "2 hamlede mat",
          "iki hamlede mat",
          "vh4",
          "qh4",
          "f3 g4",
          "g4 vh4"
        ],
        "moves": [
          {
            "san": "f3",
            "from": "f2",
            "to": "f3",
            "fen": "rnbqkbnr/pppppppp/8/8/8/5P2/PPPPP1PP/RNBQKBNR b KQkq - 0 1",
            "caption": "Beyaz f3 oynuyor: şahın önündeki çapraz zayıflıyor."
          },
          {
            "san": "e5",
            "from": "e7",
            "to": "e5",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/8/5P2/PPPPP1PP/RNBQKBNR w KQkq - 0 2",
            "caption": "Siyah merkezi alıyor, vezirin önü açılıyor."
          },
          {
            "san": "g4",
            "from": "g2",
            "to": "g4",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2",
            "caption": "g4?? İkinci büyük hata, e1-h4 çaprazı tamamen açıldı."
          },
          {
            "san": "Qh4#",
            "from": "d8",
            "to": "h4",
            "fen": "rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3",
            "caption": "Vh4#! Satranç tarihinin en kısa matı."
          }
        ],
        "lesson": "Açılışta şahın önündeki f ve g piyonlarını boş yere oynama.",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      },
      {
        "id": "COBAN_MATI_01",
        "category": "hizli-matlar",
        "title": "Çoban Matı (Scholar's Mate)",
        "summary": "Vezir ve fil f7 karesine birlikte saldırır; savunulmazsa 4 hamlede mat.",
        "keywords": [
          "coban mati",
          "coban",
          "scholars mate",
          "scholar",
          "4 hamlede mat",
          "dort hamlede mat",
          "vh5",
          "qh5",
          "vxf7",
          "qxf7",
          "f7 karesi",
          "f7 piyon",
          "f7",
          "vezir erken",
          "erken vezir"
        ],
        "moves": [
          {
            "san": "e4",
            "from": "e2",
            "to": "e4",
            "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
            "caption": "Beyaz merkeze piyon sürüyor."
          },
          {
            "san": "e5",
            "from": "e7",
            "to": "e5",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
            "caption": "Siyah da aynı şekilde karşılık veriyor."
          },
          {
            "san": "Bc4",
            "from": "f1",
            "to": "c4",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq - 1 2",
            "caption": "Fc4: fil, f7'deki zayıf piyona nişan alıyor."
          },
          {
            "san": "Nc6",
            "from": "b8",
            "to": "c6",
            "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 2 3",
            "caption": "Siyah doğal bir gelişim hamlesi yapıyor."
          },
          {
            "san": "Qh5",
            "from": "d1",
            "to": "h5",
            "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
            "caption": "Vh5: vezir de f7'ye saldırıyor. İki taş tek kareye!"
          },
          {
            "san": "Nf6",
            "from": "g8",
            "to": "f6",
            "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
            "caption": "Af6?? Saldırıyı görmedi, vezire saldırmaya çalışıyor."
          },
          {
            "san": "Qxf7#",
            "from": "h5",
            "to": "f7",
            "fen": "r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 4",
            "caption": "Vxf7#! Fil destekli vezir f7'de mat ediyor."
          }
        ],
        "lesson": "f7 (beyaz için f2) açılışta sadece şahın koruduğu en zayıf karedir. Vh5 görünce ...g6 ya da ...Ve7 ile savun.",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      },
      {
        "id": "FRIED_LIVER_01",
        "category": "acik-oyunlar",
        "title": "Kızarmış Ciğer (Fried Liver) Saldırısı",
        "summary": "İki At Savunmasında ...Axd5?? sonrası beyaz f7'ye at feda ederek şahı merkeze çeker.",
        "keywords": [
          "kizarmis ciger",
          "ciger",
          "fried liver",
          "fegatello",
          "ag5",
          "ng5",
          "axf7",
          "nxf7",
          "at fedasi",
          "at feda",
          "atini feda",
          "f7 feda",
          "f7 ye feda",
          "f7 ye at",
          "vf3",
          "qf3",
          "sah ortada",
          "sahim ortada"
        ],
        "moves": [
          {
            "san": "e4",
            "from": "e2",
            "to": "e4",
            "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
            "caption": "Açık oyun başlıyor."
          },
          {
            "san": "e5",
            "from": "e7",
            "to": "e5",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
            "caption": "Siyah simetrik cevap veriyor."
          },
          {
            "san": "Nf3",
            "from": "g1",
            "to": "f3",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
            "caption": "At gelişiyor, e5'e baskı."
          },
          {
            "san": "Nc6",
            "from": "b8",
            "to": "c6",
            "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
            "caption": "Siyah e5'i koruyor."
          },
          {
            "san": "Bc4",
            "from": "f1",
            "to": "c4",
            "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
            "caption": "İtalyan: fil f7'ye bakıyor."
          },
          {
            "san": "Nf6",
            "from": "g8",
            "to": "f6",
            "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
            "caption": "İki At Savunması."
          },
          {
            "san": "Ng5",
            "from": "f3",
            "to": "g5",
            "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4",
            "caption": "Ag5! Fil ve at f7'ye birlikte saldırıyor."
          },
          {
            "san": "d5",
            "from": "d7",
            "to": "d5",
            "fen": "r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 0 5",
            "caption": "...d5 doğru fikir: çaprazı kapat."
          },
          {
            "san": "exd5",
            "from": "e4",
            "to": "d5",
            "fen": "r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 5",
            "caption": "Beyaz piyonu alıyor."
          },
          {
            "san": "Nxd5",
            "from": "f6",
            "to": "d5",
            "fen": "r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 6",
            "caption": "...Axd5?? İşte hata! (...Aa5 gerekiyordu.)"
          },
          {
            "san": "Nxf7",
            "from": "g5",
            "to": "f7",
            "fen": "r1bqkb1r/ppp2Npp/2n5/3np3/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 6",
            "caption": "Axf7!! At feda ediliyor, şah ve vezir çatalda."
          },
          {
            "san": "Kxf7",
            "from": "e8",
            "to": "f7",
            "fen": "r1bq1b1r/ppp2kpp/2n5/3np3/2B5/8/PPPP1PPP/RNBQK2R w KQ - 0 7",
            "caption": "Şah atı almak zorunda."
          },
          {
            "san": "Qf3+",
            "from": "d1",
            "to": "f3",
            "fen": "r1bq1b1r/ppp2kpp/2n5/3np3/2B5/5Q2/PPPP1PPP/RNB1K2R b KQ - 1 7",
            "caption": "Vf3+! Şah hem d5'teki atı korumak zorunda hem de açıkta."
          },
          {
            "san": "Ke6",
            "from": "f7",
            "to": "e6",
            "fen": "r1bq1b1r/ppp3pp/2n1k3/3np3/2B5/5Q2/PPPP1PPP/RNB1K2R w KQ - 2 8",
            "caption": "...Şe6: şah tahtanın ortasında kızarıyor."
          },
          {
            "san": "Nc3",
            "from": "b1",
            "to": "c3",
            "fen": "r1bq1b1r/ppp3pp/2n1k3/3np3/2B5/2N2Q2/PPPP1PPP/R1B1K2R b KQ - 3 8",
            "caption": "Ac3: d5'e bir saldırgan daha. Beyazın saldırısı çok güçlü."
          }
        ],
        "lesson": "İki At Savunmasında 4.Ag5 d5 5.exd5 sonrası ...Axd5 yerine ...Aa5 oyna.",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      },
      {
        "id": "LEGAL_MATI_01",
        "category": "acik-oyunlar",
        "title": "Legal Matı",
        "summary": "Beyaz vezirini feda eder; siyah veziri alırsa atlar ve fil ile mat gelir.",
        "keywords": [
          "legal mati",
          "legal",
          "de legal",
          "kermur",
          "vezir fedasi",
          "vezir feda",
          "fg4",
          "bg4",
          "ad5",
          "nd5",
          "bxd1",
          "fxd1",
          "veziri birakti",
          "vezir alirsa",
          "vezir bedava",
          "vezir verdi",
          "cividen kurtul",
          "civi sahte"
        ],
        "moves": [
          {
            "san": "e4",
            "from": "e2",
            "to": "e4",
            "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
            "caption": "Açık oyun."
          },
          {
            "san": "e5",
            "from": "e7",
            "to": "e5",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
            "caption": "Siyah e5'te."
          },
          {
            "san": "Nf3",
            "from": "g1",
            "to": "f3",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
            "caption": "At e5'e baskı yapıyor."
          },
          {
            "san": "d6",
            "from": "d7",
            "to": "d6",
            "fen": "rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
            "caption": "Philidor Savunması: ...d6."
          },
          {
            "san": "Bc4",
            "from": "f1",
            "to": "c4",
            "fen": "rnbqkbnr/ppp2ppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 1 3",
            "caption": "Fil f7'ye bakıyor."
          },
          {
            "san": "Bg4",
            "from": "c8",
            "to": "g4",
            "fen": "rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 4",
            "caption": "...Fg4: f3'teki atı vezire çiviliyor (pin)."
          },
          {
            "san": "Nc3",
            "from": "b1",
            "to": "c3",
            "fen": "rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 3 4",
            "caption": "Ac3: gelişim."
          },
          {
            "san": "g6",
            "from": "g7",
            "to": "g6",
            "fen": "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5",
            "caption": "...g6? Yavaş bir hamle."
          },
          {
            "san": "Nxe5",
            "from": "f3",
            "to": "e5",
            "fen": "rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq - 0 5",
            "caption": "Axe5!! Çivi sahte: at e5'e atlıyor, vezir feda!"
          },
          {
            "san": "Bxd1",
            "from": "g4",
            "to": "d1",
            "fen": "rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6",
            "caption": "...Fxd1?? Veziri almak açgözlülük."
          },
          {
            "san": "Bxf7+",
            "from": "c4",
            "to": "f7",
            "fen": "rn1qkbnr/ppp2B1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R b KQkq - 0 6",
            "caption": "Fxf7+! Şah kaçmak zorunda."
          },
          {
            "san": "Ke7",
            "from": "e8",
            "to": "e7",
            "fen": "rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 1 7",
            "caption": "...Şe7 tek kare."
          },
          {
            "san": "Nd5#",
            "from": "c3",
            "to": "d5",
            "fen": "rn1q1bnr/ppp1kB1p/3p2p1/3NN3/4P3/8/PPPP1PPP/R1BbK2R b KQ - 2 7",
            "caption": "Ad5#! Üç küçük taş mat ediyor."
          }
        ],
        "lesson": "Bir çivi (pin) her zaman gerçek değildir. Vezir 'bedava' görünüyorsa önce mat tehditlerini kontrol et.",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      },
      {
        "id": "BLACKBURNE_SHILLING_01",
        "category": "acik-oyunlar",
        "title": "Blackburne–Shilling Tuzağı",
        "summary": "Siyah 3...Ad4 ile e5'i bırakır; beyaz açgözlüce Axe5 oynarsa siyah vezirle mat eder.",
        "keywords": [
          "blackburne",
          "shilling",
          "kostic",
          "ad4",
          "nd4",
          "vg5",
          "qg5",
          "vxg2",
          "qxg2",
          "af3",
          "nf3 mat",
          "e5 bedava"
        ],
        "moves": [
          {
            "san": "e4",
            "from": "e2",
            "to": "e4",
            "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
            "caption": "Açık oyun."
          },
          {
            "san": "e5",
            "from": "e7",
            "to": "e5",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
            "caption": "Siyah simetrik."
          },
          {
            "san": "Nf3",
            "from": "g1",
            "to": "f3",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
            "caption": "At gelişiyor."
          },
          {
            "san": "Nc6",
            "from": "b8",
            "to": "c6",
            "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
            "caption": "Siyah e5'i koruyor."
          },
          {
            "san": "Bc4",
            "from": "f1",
            "to": "c4",
            "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
            "caption": "İtalyan."
          },
          {
            "san": "Nd4",
            "from": "c6",
            "to": "d4",
            "fen": "r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
            "caption": "...Ad4!? Kural dışı görünen bir hamle: e5 bedava mı?"
          },
          {
            "san": "Nxe5",
            "from": "f3",
            "to": "e5",
            "fen": "r1bqkbnr/pppp1ppp/8/4N3/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 4",
            "caption": "Axe5? Açgözlü! Yem alındı."
          },
          {
            "san": "Qg5",
            "from": "d8",
            "to": "g5",
            "fen": "r1b1kbnr/pppp1ppp/8/4N1q1/2BnP3/8/PPPP1PPP/RNBQK2R w KQkq - 1 5",
            "caption": "...Vg5! Hem atı hem g2'yi vuruyor."
          },
          {
            "san": "Nxf7",
            "from": "e5",
            "to": "f7",
            "fen": "r1b1kbnr/pppp1Npp/8/6q1/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 5",
            "caption": "Axf7? Beyaz kaleyi kovalıyor."
          },
          {
            "san": "Qxg2",
            "from": "g5",
            "to": "g2",
            "fen": "r1b1kbnr/pppp1Npp/8/8/2BnP3/8/PPPP1PqP/RNBQK2R w KQkq - 0 6",
            "caption": "...Vxg2: kale tehdidi."
          },
          {
            "san": "Rf1",
            "from": "h1",
            "to": "f1",
            "fen": "r1b1kbnr/pppp1Npp/8/8/2BnP3/8/PPPP1PqP/RNBQKR2 b Qkq - 1 6",
            "caption": "Kf1 tek savunma."
          },
          {
            "san": "Qxe4+",
            "from": "g2",
            "to": "e4",
            "fen": "r1b1kbnr/pppp1Npp/8/8/2Bnq3/8/PPPP1P1P/RNBQKR2 w Qkq - 0 7",
            "caption": "...Vxe4+! Şah çeken vezir."
          },
          {
            "san": "Be2",
            "from": "c4",
            "to": "e2",
            "fen": "r1b1kbnr/pppp1Npp/8/8/3nq3/8/PPPPBP1P/RNBQKR2 b Qkq - 1 7",
            "caption": "Fe2 araya giriyor."
          },
          {
            "san": "Nf3#",
            "from": "d4",
            "to": "f3",
            "fen": "r1b1kbnr/pppp1Npp/8/8/4q3/5n2/PPPPBP1P/RNBQKR2 w Qkq - 2 8",
            "caption": "...Af3#! Boğulmuş mata yakın bir bitiş."
          }
        ],
        "lesson": "Bedava piyon bazen yemdir. Almadan önce rakibin vezir hamlelerini kontrol et.",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      },
      {
        "id": "PETROV_TUZAK_01",
        "category": "acik-oyunlar",
        "title": "Petrov (Rus) Savunması Vezir Tuzağı",
        "summary": "Petrov'da simetriyi bozmadan ...Axe4 oynayan siyah, Ve2 ve açık şahla vezirini kaybeder.",
        "keywords": [
          "petrov tuzagi",
          "rus tuzagi",
          "russian",
          "ve2",
          "qe2",
          "ac6+",
          "nc6+",
          "acik sah",
          "discovered check",
          "simetri"
        ],
        "moves": [
          {
            "san": "e4",
            "from": "e2",
            "to": "e4",
            "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
            "caption": "Açık oyun."
          },
          {
            "san": "e5",
            "from": "e7",
            "to": "e5",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
            "caption": "Siyah e5'te."
          },
          {
            "san": "Nf3",
            "from": "g1",
            "to": "f3",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
            "caption": "At e5'e saldırıyor."
          },
          {
            "san": "Nf6",
            "from": "g8",
            "to": "f6",
            "fen": "rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
            "caption": "Petrov: siyah karşı saldırı yapıyor."
          },
          {
            "san": "Nxe5",
            "from": "f3",
            "to": "e5",
            "fen": "rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq - 0 3",
            "caption": "Axe5: piyonu aldı."
          },
          {
            "san": "Nxe4",
            "from": "f6",
            "to": "e4",
            "fen": "rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4",
            "caption": "...Axe4? Simetriyi korumak tuzaktır (...d6 gerekiyordu)."
          },
          {
            "san": "Qe2",
            "from": "d1",
            "to": "e2",
            "fen": "rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq - 1 4",
            "caption": "Ve2! e-hattında bir şey olacak."
          },
          {
            "san": "Nf6",
            "from": "e4",
            "to": "f6",
            "fen": "rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5",
            "caption": "...Af6?? Veziri görmedi."
          },
          {
            "san": "Nc6+",
            "from": "e5",
            "to": "c6",
            "fen": "rnbqkb1r/pppp1ppp/2N2n2/8/8/8/PPPPQPPP/RNB1KB1R b KQkq - 3 5",
            "caption": "Ac6+!! Açık şah: at hem şaha yol açıyor hem d8'deki veziri vuruyor."
          }
        ],
        "lesson": "Petrov'da 3.Axe5 sonrası önce ...d6 ile atı kov, sonra e4'ü al.",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      },
      {
        "id": "FIL_TUZAGI_01",
        "category": "vezir-piyonu",
        "title": "Fil Tuzağı (Elephant Trap)",
        "summary": "Vezir Gambiti Reddinde beyaz d5'i alırsa ...Fb4+ ile vezir kaybeder.",
        "keywords": [
          "fil tuzagi",
          "elephant",
          "elephant trap",
          "vezir gambiti reddi",
          "queens gambit declined",
          "fg5",
          "bg5",
          "axd5",
          "nxd5",
          "abd7",
          "nbd7",
          "fb4+",
          "bb4+",
          "cxd5",
          "civili",
          "civili at",
          "d5 civili"
        ],
        "moves": [
          {
            "san": "d4",
            "from": "d2",
            "to": "d4",
            "fen": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
            "caption": "Vezir piyonu açılışı."
          },
          {
            "san": "d5",
            "from": "d7",
            "to": "d5",
            "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
            "caption": "Siyah merkezde."
          },
          {
            "san": "c4",
            "from": "c2",
            "to": "c4",
            "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
            "caption": "Vezir Gambiti!"
          },
          {
            "san": "e6",
            "from": "e7",
            "to": "e6",
            "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
            "caption": "...e6: gambiti reddediyor."
          },
          {
            "san": "Nc3",
            "from": "b1",
            "to": "c3",
            "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3",
            "caption": "Gelişim."
          },
          {
            "san": "Nf6",
            "from": "g8",
            "to": "f6",
            "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",
            "caption": "Siyah da gelişiyor."
          },
          {
            "san": "Bg5",
            "from": "c1",
            "to": "g5",
            "fen": "rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4",
            "caption": "Fg5: f6'daki atı çiviliyor."
          },
          {
            "san": "Nbd7",
            "from": "b8",
            "to": "d7",
            "fen": "r1bqkb1r/pppn1ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR w KQkq - 4 5",
            "caption": "...Abd7: yem burada kuruluyor."
          },
          {
            "san": "cxd5",
            "from": "c4",
            "to": "d5",
            "fen": "r1bqkb1r/pppn1ppp/4pn2/3P2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq - 0 5",
            "caption": "Beyaz merkezde değişiyor."
          },
          {
            "san": "exd5",
            "from": "e6",
            "to": "d5",
            "fen": "r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq - 0 6",
            "caption": "Siyah geri alıyor."
          },
          {
            "san": "Nxd5",
            "from": "c3",
            "to": "d5",
            "fen": "r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6",
            "caption": "Axd5?? Çivili at 'bedava' gibi görünüyor..."
          },
          {
            "san": "Nxd5",
            "from": "f6",
            "to": "d5",
            "fen": "r1bqkb1r/pppn1ppp/8/3n2B1/3P4/8/PP2PPPP/R2QKBNR w KQkq - 0 7",
            "caption": "...Axd5! Siyah veziri feda ediyor!"
          },
          {
            "san": "Bxd8",
            "from": "g5",
            "to": "d8",
            "fen": "r1bBkb1r/pppn1ppp/8/3n4/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 7",
            "caption": "Fxd8 vezir alındı. Ama..."
          },
          {
            "san": "Bb4+",
            "from": "f8",
            "to": "b4",
            "fen": "r1bBk2r/pppn1ppp/8/3n4/1b1P4/8/PP2PPPP/R2QKBNR w KQkq - 1 8",
            "caption": "...Fb4+! Şah çekip beyaz veziri vuruyor."
          },
          {
            "san": "Qd2",
            "from": "d1",
            "to": "d2",
            "fen": "r1bBk2r/pppn1ppp/8/3n4/1b1P4/8/PP1QPPPP/R3KBNR b KQkq - 2 8",
            "caption": "Vd2 tek savunma."
          },
          {
            "san": "Bxd2+",
            "from": "b4",
            "to": "d2",
            "fen": "r1bBk2r/pppn1ppp/8/3n4/3P4/8/PP1bPPPP/R3KBNR w KQkq - 0 9",
            "caption": "...Fxd2+ vezir geri."
          },
          {
            "san": "Kxd2",
            "from": "e1",
            "to": "d2",
            "fen": "r1bBk2r/pppn1ppp/8/3n4/3P4/8/PP1KPPPP/R4BNR b kq - 0 9",
            "caption": "Şxd2."
          },
          {
            "san": "Kxd8",
            "from": "e8",
            "to": "d8",
            "fen": "r1bk3r/pppn1ppp/8/3n4/3P4/8/PP1KPPPP/R4BNR w - - 0 10",
            "caption": "...Şxd8: siyah bir taş önde."
          }
        ],
        "lesson": "Çivili bir atı almadan önce, çivinin bozulmasıyla gelen şahları hesapla.",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      },
      {
        "id": "LASKER_TUZAGI_01",
        "category": "vezir-piyonu",
        "title": "Lasker Tuzağı (Albin Karşı Gambiti)",
        "summary": "Siyah piyonu g1'de ATA terfi ettirerek şah çeker ve kazanır. Nadir bir alt terfi!",
        "keywords": [
          "lasker",
          "lasker tuzagi",
          "albin",
          "karsi gambit",
          "counter gambit",
          "alt terfi",
          "at terfi",
          "ata terfi",
          "underpromotion",
          "fxg1",
          "terfi",
          "son sira",
          "vezir degil at",
          "fb4+",
          "bb4+"
        ],
        "moves": [
          {
            "san": "d4",
            "from": "d2",
            "to": "d4",
            "fen": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
            "caption": "Vezir piyonu."
          },
          {
            "san": "d5",
            "from": "d7",
            "to": "d5",
            "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
            "caption": "Siyah merkezde."
          },
          {
            "san": "c4",
            "from": "c2",
            "to": "c4",
            "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
            "caption": "Vezir Gambiti."
          },
          {
            "san": "e5",
            "from": "e7",
            "to": "e5",
            "fen": "rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
            "caption": "...e5!? Albin Karşı Gambiti."
          },
          {
            "san": "dxe5",
            "from": "d4",
            "to": "e5",
            "fen": "rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq - 0 3",
            "caption": "Beyaz piyonu alıyor."
          },
          {
            "san": "d4",
            "from": "d5",
            "to": "d4",
            "fen": "rnbqkbnr/ppp2ppp/8/4P3/2Pp4/8/PP2PPPP/RNBQKBNR w KQkq - 0 4",
            "caption": "...d4: piyon beyazın içine giriyor."
          },
          {
            "san": "e3",
            "from": "e2",
            "to": "e3",
            "fen": "rnbqkbnr/ppp2ppp/8/4P3/2Pp4/4P3/PP3PPP/RNBQKBNR b KQkq - 0 4",
            "caption": "e3? Doğal görünen ama hatalı bir hamle."
          },
          {
            "san": "Bb4+",
            "from": "f8",
            "to": "b4",
            "fen": "rnbqk1nr/ppp2ppp/8/4P3/1bPp4/4P3/PP3PPP/RNBQKBNR w KQkq - 1 5",
            "caption": "...Fb4+!"
          },
          {
            "san": "Bd2",
            "from": "c1",
            "to": "d2",
            "fen": "rnbqk1nr/ppp2ppp/8/4P3/1bPp4/4P3/PP1B1PPP/RN1QKBNR b KQkq - 2 5",
            "caption": "Fd2."
          },
          {
            "san": "dxe3",
            "from": "d4",
            "to": "e3",
            "fen": "rnbqk1nr/ppp2ppp/8/4P3/1bP5/4p3/PP1B1PPP/RN1QKBNR w KQkq - 0 6",
            "caption": "...dxe3! Siyah fil vermeye hazır."
          },
          {
            "san": "Bxb4",
            "from": "d2",
            "to": "b4",
            "fen": "rnbqk1nr/ppp2ppp/8/4P3/1BP5/4p3/PP3PPP/RN1QKBNR b KQkq - 0 6",
            "caption": "Fxb4?? Fil alındı."
          },
          {
            "san": "exf2+",
            "from": "e3",
            "to": "f2",
            "fen": "rnbqk1nr/ppp2ppp/8/4P3/1BP5/8/PP3pPP/RN1QKBNR w KQkq - 0 7",
            "caption": "...exf2+ şah çekiyor."
          },
          {
            "san": "Ke2",
            "from": "e1",
            "to": "e2",
            "fen": "rnbqk1nr/ppp2ppp/8/4P3/1BP5/8/PP2KpPP/RN1Q1BNR b kq - 1 7",
            "caption": "Şe2."
          },
          {
            "san": "fxg1=N+",
            "from": "f2",
            "to": "g1",
            "fen": "rnbqk1nr/ppp2ppp/8/4P3/1BP5/8/PP2K1PP/RN1Q1BnR w kq - 0 8",
            "caption": "...fxg1=A+!! Vezir değil ATA terfi, çünkü şah çekiyor!"
          },
          {
            "san": "Ke1",
            "from": "e2",
            "to": "e1",
            "fen": "rnbqk1nr/ppp2ppp/8/4P3/1BP5/8/PP4PP/RN1QKBnR b kq - 1 8",
            "caption": "Şe1."
          },
          {
            "san": "Qh4+",
            "from": "d8",
            "to": "h4",
            "fen": "rnb1k1nr/ppp2ppp/8/4P3/1BP4q/8/PP4PP/RN1QKBnR w kq - 2 9",
            "caption": "...Vh4+ ve siyah saldırısı ezici."
          }
        ],
        "lesson": "Albin'de 4.e3? yerine 4.Af3 oyna. Terfide her zaman vezir en iyisi değildir!",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      },
      {
        "id": "ENGLUND_TUZAGI_01",
        "category": "vezir-piyonu",
        "title": "Englund Gambiti Tuzağı",
        "summary": "1.d4 e5 sonrası beyaz b2'yi bırakırsa siyah vezir c1'de mat eder.",
        "keywords": [
          "englund",
          "englund gambiti",
          "ve7",
          "qe7",
          "vb4",
          "qb4",
          "vxb2",
          "qxb2",
          "vc1",
          "qc1",
          "b2 piyonu"
        ],
        "moves": [
          {
            "san": "d4",
            "from": "d2",
            "to": "d4",
            "fen": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
            "caption": "Beyaz d4."
          },
          {
            "san": "e5",
            "from": "e7",
            "to": "e5",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
            "caption": "...e5?! Englund Gambiti: şüpheli ama tuzaklı."
          },
          {
            "san": "dxe5",
            "from": "d4",
            "to": "e5",
            "fen": "rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq - 0 2",
            "caption": "Beyaz piyonu alıyor."
          },
          {
            "san": "Nc6",
            "from": "b8",
            "to": "c6",
            "fen": "r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq - 1 3",
            "caption": "...Ac6: e5'e baskı."
          },
          {
            "san": "Nf3",
            "from": "g1",
            "to": "f3",
            "fen": "r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq - 2 3",
            "caption": "Af3 piyonu koruyor."
          },
          {
            "san": "Qe7",
            "from": "d8",
            "to": "e7",
            "fen": "r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq - 3 4",
            "caption": "...Ve7: vezir e5'e bakıyor."
          },
          {
            "san": "Bf4",
            "from": "c1",
            "to": "f4",
            "fen": "r1b1kbnr/ppppqppp/2n5/4P3/5B2/5N2/PPP1PPPP/RN1QKB1R b KQkq - 4 4",
            "caption": "Ff4 de koruyor."
          },
          {
            "san": "Qb4+",
            "from": "e7",
            "to": "b4",
            "fen": "r1b1kbnr/pppp1ppp/2n5/4P3/1q3B2/5N2/PPP1PPPP/RN1QKB1R w KQkq - 5 5",
            "caption": "...Vb4+! Çatal: şah ve b2."
          },
          {
            "san": "Bd2",
            "from": "f4",
            "to": "d2",
            "fen": "r1b1kbnr/pppp1ppp/2n5/4P3/1q6/5N2/PPPBPPPP/RN1QKB1R b KQkq - 6 5",
            "caption": "Fd2."
          },
          {
            "san": "Qxb2",
            "from": "b4",
            "to": "b2",
            "fen": "r1b1kbnr/pppp1ppp/2n5/4P3/8/5N2/PqPBPPPP/RN1QKB1R w KQkq - 0 6",
            "caption": "...Vxb2: kale tehdidi."
          },
          {
            "san": "Bc3",
            "from": "d2",
            "to": "c3",
            "fen": "r1b1kbnr/pppp1ppp/2n5/4P3/8/2B2N2/PqP1PPPP/RN1QKB1R b KQkq - 1 6",
            "caption": "Fc3? Doğal ama hatalı."
          },
          {
            "san": "Bb4",
            "from": "f8",
            "to": "b4",
            "fen": "r1b1k1nr/pppp1ppp/2n5/4P3/1b6/2B2N2/PqP1PPPP/RN1QKB1R w KQkq - 2 7",
            "caption": "...Fb4! Çivi."
          },
          {
            "san": "Qd2",
            "from": "d1",
            "to": "d2",
            "fen": "r1b1k1nr/pppp1ppp/2n5/4P3/1b6/2B2N2/PqPQPPPP/RN2KB1R b KQkq - 3 7",
            "caption": "Vd2??"
          },
          {
            "san": "Bxc3",
            "from": "b4",
            "to": "c3",
            "fen": "r1b1k1nr/pppp1ppp/2n5/4P3/8/2b2N2/PqPQPPPP/RN2KB1R w KQkq - 0 8",
            "caption": "...Fxc3!"
          },
          {
            "san": "Qxc3",
            "from": "d2",
            "to": "c3",
            "fen": "r1b1k1nr/pppp1ppp/2n5/4P3/8/2Q2N2/PqP1PPPP/RN2KB1R b KQkq - 0 8",
            "caption": "Vxc3."
          },
          {
            "san": "Qc1#",
            "from": "b2",
            "to": "c1",
            "fen": "r1b1k1nr/pppp1ppp/2n5/4P3/8/2Q2N2/P1P1PPPP/RNq1KB1R w KQkq - 1 9",
            "caption": "...Vc1#! Kale ve şah aynı hatta kaldı."
          }
        ],
        "lesson": "Englund'da beyaz için en güvenli yol 5.Vd2 veya 5.Ac3 ile sakin gelişmektir.",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      },
      {
        "id": "NUH_GEMISI_01",
        "category": "ispanyol",
        "title": "Nuh'un Gemisi Tuzağı (Noah's Ark)",
        "summary": "İspanyol'da b3'teki beyaz fil ...c5-c4 piyon zinciriyle hapsedilir.",
        "keywords": [
          "nuh",
          "nuhun gemisi",
          "noah",
          "noahs ark",
          "fil hapsi",
          "fil kapani",
          "hapsolan fil",
          "fb3",
          "bb3",
          "a6 b5",
          "c5 c4",
          "piyon zinciri"
        ],
        "moves": [
          {
            "san": "e4",
            "from": "e2",
            "to": "e4",
            "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
            "caption": "Açık oyun."
          },
          {
            "san": "e5",
            "from": "e7",
            "to": "e5",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
            "caption": "Siyah e5."
          },
          {
            "san": "Nf3",
            "from": "g1",
            "to": "f3",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
            "caption": "At gelişiyor."
          },
          {
            "san": "Nc6",
            "from": "b8",
            "to": "c6",
            "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
            "caption": "Siyah koruyor."
          },
          {
            "san": "Bb5",
            "from": "f1",
            "to": "b5",
            "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
            "caption": "İspanyol (Ruy Lopez)!"
          },
          {
            "san": "a6",
            "from": "a7",
            "to": "a6",
            "fen": "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4",
            "caption": "...a6: fili soruyor."
          },
          {
            "san": "Ba4",
            "from": "b5",
            "to": "a4",
            "fen": "r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 1 4",
            "caption": "Fa4."
          },
          {
            "san": "d6",
            "from": "d7",
            "to": "d6",
            "fen": "r1bqkbnr/1pp2ppp/p1np4/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5",
            "caption": "...d6: Steinitz savunması."
          },
          {
            "san": "d4",
            "from": "d2",
            "to": "d4",
            "fen": "r1bqkbnr/1pp2ppp/p1np4/4p3/B2PP3/5N2/PPP2PPP/RNBQK2R b KQkq - 0 5",
            "caption": "d4: merkezi açıyor."
          },
          {
            "san": "b5",
            "from": "b7",
            "to": "b5",
            "fen": "r1bqkbnr/2p2ppp/p1np4/1p2p3/B2PP3/5N2/PPP2PPP/RNBQK2R w KQkq - 0 6",
            "caption": "...b5: fili kovalamaya devam."
          },
          {
            "san": "Bb3",
            "from": "a4",
            "to": "b3",
            "fen": "r1bqkbnr/2p2ppp/p1np4/1p2p3/3PP3/1B3N2/PPP2PPP/RNBQK2R b KQkq - 1 6",
            "caption": "Fb3."
          },
          {
            "san": "Nxd4",
            "from": "c6",
            "to": "d4",
            "fen": "r1bqkbnr/2p2ppp/p2p4/1p2p3/3nP3/1B3N2/PPP2PPP/RNBQK2R w KQkq - 0 7",
            "caption": "...Axd4!"
          },
          {
            "san": "Nxd4",
            "from": "f3",
            "to": "d4",
            "fen": "r1bqkbnr/2p2ppp/p2p4/1p2p3/3NP3/1B6/PPP2PPP/RNBQK2R b KQkq - 0 7",
            "caption": "Axd4."
          },
          {
            "san": "exd4",
            "from": "e5",
            "to": "d4",
            "fen": "r1bqkbnr/2p2ppp/p2p4/1p6/3pP3/1B6/PPP2PPP/RNBQK2R w KQkq - 0 8",
            "caption": "...exd4."
          },
          {
            "san": "Qxd4",
            "from": "d1",
            "to": "d4",
            "fen": "r1bqkbnr/2p2ppp/p2p4/1p6/3QP3/1B6/PPP2PPP/RNB1K2R b KQkq - 0 8",
            "caption": "Vxd4?? Piyonu vezirle aldı."
          },
          {
            "san": "c5",
            "from": "c7",
            "to": "c5",
            "fen": "r1bqkbnr/5ppp/p2p4/1pp5/3QP3/1B6/PPP2PPP/RNB1K2R w KQkq - 0 9",
            "caption": "...c5! Vezir kovalanıyor."
          },
          {
            "san": "Qd5",
            "from": "d4",
            "to": "d5",
            "fen": "r1bqkbnr/5ppp/p2p4/1ppQ4/4P3/1B6/PPP2PPP/RNB1K2R b KQkq - 1 9",
            "caption": "Vd5."
          },
          {
            "san": "Be6",
            "from": "c8",
            "to": "e6",
            "fen": "r2qkbnr/5ppp/p2pb3/1ppQ4/4P3/1B6/PPP2PPP/RNB1K2R w KQkq - 2 10",
            "caption": "...Fe6 tempo kazanıyor."
          },
          {
            "san": "Qc6+",
            "from": "d5",
            "to": "c6",
            "fen": "r2qkbnr/5ppp/p1Qpb3/1pp5/4P3/1B6/PPP2PPP/RNB1K2R b KQkq - 3 10",
            "caption": "Vc6+."
          },
          {
            "san": "Bd7",
            "from": "e6",
            "to": "d7",
            "fen": "r2qkbnr/3b1ppp/p1Qp4/1pp5/4P3/1B6/PPP2PPP/RNB1K2R w KQkq - 4 11",
            "caption": "...Fd7."
          },
          {
            "san": "Qd5",
            "from": "c6",
            "to": "d5",
            "fen": "r2qkbnr/3b1ppp/p2p4/1ppQ4/4P3/1B6/PPP2PPP/RNB1K2R b KQkq - 5 11",
            "caption": "Vd5."
          },
          {
            "san": "c4",
            "from": "c5",
            "to": "c4",
            "fen": "r2qkbnr/3b1ppp/p2p4/1p1Q4/2p1P3/1B6/PPP2PPP/RNB1K2R w KQkq - 0 12",
            "caption": "...c4! Fil a2-b3'te hapsoldu. Nuh'un gemisi kapandı!"
          }
        ],
        "lesson": "İspanyol'da filini b3'te bırakırken ...a6-b5-c5-c4 piyon zincirine dikkat et.",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      },
      {
        "id": "OLTA_TUZAGI_01",
        "category": "ispanyol",
        "title": "Olta Tuzağı (Fishing Pole)",
        "summary": "Siyah g4'e atını yem olarak koyar; hxg4 alınırsa h-hattı açılır ve mat gelir.",
        "keywords": [
          "olta",
          "olta tuzagi",
          "fishing pole",
          "fishing",
          "ag4",
          "ng4",
          "h5",
          "h hatti",
          "h sutunu",
          "h piyonu",
          "rok h",
          "hxg4",
          "at yemi",
          "vh4 h2"
        ],
        "moves": [
          {
            "san": "e4",
            "from": "e2",
            "to": "e4",
            "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
            "caption": "Açık oyun."
          },
          {
            "san": "e5",
            "from": "e7",
            "to": "e5",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
            "caption": "Siyah e5."
          },
          {
            "san": "Nf3",
            "from": "g1",
            "to": "f3",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
            "caption": "At."
          },
          {
            "san": "Nc6",
            "from": "b8",
            "to": "c6",
            "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
            "caption": "Siyah at."
          },
          {
            "san": "Bb5",
            "from": "f1",
            "to": "b5",
            "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
            "caption": "İspanyol."
          },
          {
            "san": "Nf6",
            "from": "g8",
            "to": "f6",
            "fen": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
            "caption": "...Af6: Berlin."
          },
          {
            "san": "O-O",
            "from": "e1",
            "to": "g1",
            "fen": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4",
            "caption": "Kısa rok."
          },
          {
            "san": "Ng4",
            "from": "f6",
            "to": "g4",
            "fen": "r1bqkb1r/pppp1ppp/2n5/1B2p3/4P1n1/5N2/PPPP1PPP/RNBQ1RK1 w kq - 6 5",
            "caption": "...Ag4!? Olta atıldı."
          },
          {
            "san": "h3",
            "from": "h2",
            "to": "h3",
            "fen": "r1bqkb1r/pppp1ppp/2n5/1B2p3/4P1n1/5N1P/PPPP1PP1/RNBQ1RK1 b kq - 0 5",
            "caption": "h3: 'At nereye gidiyor?'"
          },
          {
            "san": "h5",
            "from": "h7",
            "to": "h5",
            "fen": "r1bqkb1r/pppp1pp1/2n5/1B2p2p/4P1n1/5N1P/PPPP1PP1/RNBQ1RK1 w kq - 0 6",
            "caption": "...h5!! At bırakılıyor!"
          },
          {
            "san": "hxg4",
            "from": "h3",
            "to": "g4",
            "fen": "r1bqkb1r/pppp1pp1/2n5/1B2p2p/4P1P1/5N2/PPPP1PP1/RNBQ1RK1 b kq - 0 6",
            "caption": "hxg4?? Yem yutuldu."
          },
          {
            "san": "hxg4",
            "from": "h5",
            "to": "g4",
            "fen": "r1bqkb1r/pppp1pp1/2n5/1B2p3/4P1p1/5N2/PPPP1PP1/RNBQ1RK1 w kq - 0 7",
            "caption": "...hxg4: h-hattı açıldı, kale h8'de bekliyor."
          },
          {
            "san": "Ne1",
            "from": "f3",
            "to": "e1",
            "fen": "r1bqkb1r/pppp1pp1/2n5/1B2p3/4P1p1/8/PPPP1PP1/RNBQNRK1 b kq - 1 7",
            "caption": "Ae1: g4 tehdidinden kaçış."
          },
          {
            "san": "Qh4",
            "from": "d8",
            "to": "h4",
            "fen": "r1b1kb1r/pppp1pp1/2n5/1B2p3/4P1pq/8/PPPP1PP1/RNBQNRK1 w kq - 2 8",
            "caption": "...Vh4: h2 tehdidi."
          },
          {
            "san": "f3",
            "from": "f2",
            "to": "f3",
            "fen": "r1b1kb1r/pppp1pp1/2n5/1B2p3/4P1pq/5P2/PPPP2P1/RNBQNRK1 b kq - 0 8",
            "caption": "f3: şaha nefes vermek istiyor."
          },
          {
            "san": "g3",
            "from": "g4",
            "to": "g3",
            "fen": "r1b1kb1r/pppp1pp1/2n5/1B2p3/4P2q/5Pp1/PPPP2P1/RNBQNRK1 w kq - 0 9",
            "caption": "...g3! Vh2# tehdidi durdurulamıyor."
          }
        ],
        "lesson": "Rok yapılmış şahın önünde açılan h-hattı ölümcüldür. Olta atını almak yerine Te1 veya c3 oyna.",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      },
      {
        "id": "MORTIMER_TUZAGI_01",
        "category": "ispanyol",
        "title": "Mortimer Tuzağı",
        "summary": "Siyah ...Ae7 ile e5'i bırakır; Axe5? sonrası ...c6 ve ...Va5+ çatalı kazanır.",
        "keywords": [
          "mortimer",
          "mortimer tuzagi",
          "ae7",
          "ne7",
          "va5+",
          "qa5+",
          "va5",
          "qa5",
          "c6 fil",
          "berlin d3",
          "catal"
        ],
        "moves": [
          {
            "san": "e4",
            "from": "e2",
            "to": "e4",
            "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
            "caption": "Açık oyun."
          },
          {
            "san": "e5",
            "from": "e7",
            "to": "e5",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
            "caption": "Siyah e5."
          },
          {
            "san": "Nf3",
            "from": "g1",
            "to": "f3",
            "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
            "caption": "At."
          },
          {
            "san": "Nc6",
            "from": "b8",
            "to": "c6",
            "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
            "caption": "Siyah at."
          },
          {
            "san": "Bb5",
            "from": "f1",
            "to": "b5",
            "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
            "caption": "İspanyol."
          },
          {
            "san": "Nf6",
            "from": "g8",
            "to": "f6",
            "fen": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
            "caption": "...Af6: Berlin."
          },
          {
            "san": "d3",
            "from": "d2",
            "to": "d3",
            "fen": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq - 0 4",
            "caption": "d3: sakin."
          },
          {
            "san": "Ne7",
            "from": "c6",
            "to": "e7",
            "fen": "r1bqkb1r/ppppnppp/5n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 1 5",
            "caption": "...Ae7!? e5 yalnız bırakıldı. Bu bir davet."
          },
          {
            "san": "Nxe5",
            "from": "f3",
            "to": "e5",
            "fen": "r1bqkb1r/ppppnppp/5n2/1B2N3/4P3/3P4/PPP2PPP/RNBQK2R b KQkq - 0 5",
            "caption": "Axe5? Davet kabul edildi."
          },
          {
            "san": "c6",
            "from": "c7",
            "to": "c6",
            "fen": "r1bqkb1r/pp1pnppp/2p2n2/1B2N3/4P3/3P4/PPP2PPP/RNBQK2R w KQkq - 0 6",
            "caption": "...c6! Fil kovalanıyor."
          },
          {
            "san": "Ba4",
            "from": "b5",
            "to": "a4",
            "fen": "r1bqkb1r/pp1pnppp/2p2n2/4N3/B3P3/3P4/PPP2PPP/RNBQK2R b KQkq - 1 6",
            "caption": "Fa4."
          },
          {
            "san": "Qa5+",
            "from": "d8",
            "to": "a5",
            "fen": "r1b1kb1r/pp1pnppp/2p2n2/q3N3/B3P3/3P4/PPP2PPP/RNBQK2R w KQkq - 2 7",
            "caption": "...Va5+! Çatal: şah ve e5'teki at."
          },
          {
            "san": "c3",
            "from": "c2",
            "to": "c3",
            "fen": "r1b1kb1r/pp1pnppp/2p2n2/q3N3/B3P3/2PP4/PP3PPP/RNBQK2R b KQkq - 0 7",
            "caption": "c3."
          },
          {
            "san": "Qxe5",
            "from": "a5",
            "to": "e5",
            "fen": "r1b1kb1r/pp1pnppp/2p2n2/4q3/B3P3/2PP4/PP3PPP/RNBQK2R w KQkq - 0 8",
            "caption": "...Vxe5: siyah bir taş önde."
          }
        ],
        "lesson": "Çaprazlarda şah çeken vezir çatallarına dikkat et: a5-e1 çaprazı açıkken atı merkeze atma.",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      },
      {
        "id": "SIBIRYA_TUZAGI_01",
        "category": "yari-acik",
        "title": "Sibirya Tuzağı (Smith-Morra)",
        "summary": "Smith-Morra Gambitinde beyaz h3?? oynarsa ...Ad4! ile vezir ya da mat kazanılır.",
        "keywords": [
          "sibirya",
          "siberian",
          "smith morra",
          "morra",
          "morra gambit",
          "ad4",
          "nd4",
          "vh2",
          "qh2",
          "h3 hatasi",
          "vc7",
          "qc7"
        ],
        "moves": [
          {
            "san": "e4",
            "from": "e2",
            "to": "e4",
            "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
            "caption": "Beyaz e4."
          },
          {
            "san": "c5",
            "from": "c7",
            "to": "c5",
            "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
            "caption": "...c5: Sicilya."
          },
          {
            "san": "d4",
            "from": "d2",
            "to": "d4",
            "fen": "rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2",
            "caption": "d4."
          },
          {
            "san": "cxd4",
            "from": "c5",
            "to": "d4",
            "fen": "rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",
            "caption": "...cxd4."
          },
          {
            "san": "c3",
            "from": "c2",
            "to": "c3",
            "fen": "rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq - 0 3",
            "caption": "c3: Smith-Morra Gambiti!"
          },
          {
            "san": "dxc3",
            "from": "d4",
            "to": "c3",
            "fen": "rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq - 0 4",
            "caption": "...dxc3: gambit kabul."
          },
          {
            "san": "Nxc3",
            "from": "b1",
            "to": "c3",
            "fen": "rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq - 0 4",
            "caption": "Axc3: hızlı gelişim."
          },
          {
            "san": "Nc6",
            "from": "b8",
            "to": "c6",
            "fen": "r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq - 1 5",
            "caption": "...Ac6."
          },
          {
            "san": "Nf3",
            "from": "g1",
            "to": "f3",
            "fen": "r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq - 2 5",
            "caption": "Af3."
          },
          {
            "san": "e6",
            "from": "e7",
            "to": "e6",
            "fen": "r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq - 0 6",
            "caption": "...e6."
          },
          {
            "san": "Bc4",
            "from": "f1",
            "to": "c4",
            "fen": "r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq - 1 6",
            "caption": "Fc4."
          },
          {
            "san": "Qc7",
            "from": "d8",
            "to": "c7",
            "fen": "r1b1kbnr/ppqp1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R w KQkq - 2 7",
            "caption": "...Vc7: vezir h2'ye bakan çaprazda."
          },
          {
            "san": "O-O",
            "from": "e1",
            "to": "g1",
            "fen": "r1b1kbnr/ppqp1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq - 3 7",
            "caption": "Rok."
          },
          {
            "san": "Nf6",
            "from": "g8",
            "to": "f6",
            "fen": "r1b1kb1r/ppqp1ppp/2n1pn2/8/2B1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq - 4 8",
            "caption": "...Af6."
          },
          {
            "san": "Qe2",
            "from": "d1",
            "to": "e2",
            "fen": "r1b1kb1r/ppqp1ppp/2n1pn2/8/2B1P3/2N2N2/PP2QPPP/R1B2RK1 b kq - 5 8",
            "caption": "Ve2."
          },
          {
            "san": "Ng4",
            "from": "f6",
            "to": "g4",
            "fen": "r1b1kb1r/ppqp1ppp/2n1p3/8/2B1P1n1/2N2N2/PP2QPPP/R1B2RK1 w kq - 6 9",
            "caption": "...Ag4!? h2'ye ikinci saldırgan."
          },
          {
            "san": "h3",
            "from": "h2",
            "to": "h3",
            "fen": "r1b1kb1r/ppqp1ppp/2n1p3/8/2B1P1n1/2N2N1P/PP2QPP1/R1B2RK1 b kq - 0 9",
            "caption": "h3?? Atı kovalamak istedi..."
          },
          {
            "san": "Nd4",
            "from": "c6",
            "to": "d4",
            "fen": "r1b1kb1r/ppqp1ppp/4p3/8/2BnP1n1/2N2N1P/PP2QPP1/R1B2RK1 w kq - 1 10",
            "caption": "...Ad4!! Vezir saldırı altında."
          },
          {
            "san": "Nxd4",
            "from": "f3",
            "to": "d4",
            "fen": "r1b1kb1r/ppqp1ppp/4p3/8/2BNP1n1/2N4P/PP2QPP1/R1B2RK1 b kq - 0 10",
            "caption": "Axd4??"
          },
          {
            "san": "Qh2#",
            "from": "c7",
            "to": "h2",
            "fen": "r1b1kb1r/pp1p1ppp/4p3/8/2BNP1n1/2N4P/PP2QPPq/R1B2RK1 w kq - 1 11",
            "caption": "...Vh2#! Sibirya soğuğu."
          }
        ],
        "lesson": "Rakibin vezir ve atı h2'ye bakıyorsa h3 ile atı kovalamadan önce tüm tehditleri say.",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      },
      {
        "id": "MAGNUS_SMITH_01",
        "category": "yari-acik",
        "title": "Magnus Smith Tuzağı",
        "summary": "Sicilya'da beyaz e5 ile merkezi patlatır; ...dxe5?? sonrası Fxf7+ ile siyah vezir düşer.",
        "keywords": [
          "magnus smith",
          "magnus",
          "sozin",
          "fc4 g6",
          "bc4 g6",
          "dragon fc4",
          "e5 dxe5",
          "fxf7+",
          "bxf7+",
          "vxd8",
          "qxd8"
        ],
        "moves": [
          {
            "san": "e4",
            "from": "e2",
            "to": "e4",
            "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
            "caption": "e4."
          },
          {
            "san": "c5",
            "from": "c7",
            "to": "c5",
            "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
            "caption": "...c5: Sicilya."
          },
          {
            "san": "Nf3",
            "from": "g1",
            "to": "f3",
            "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
            "caption": "Af3."
          },
          {
            "san": "d6",
            "from": "d7",
            "to": "d6",
            "fen": "rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
            "caption": "...d6."
          },
          {
            "san": "d4",
            "from": "d2",
            "to": "d4",
            "fen": "rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 3",
            "caption": "d4."
          },
          {
            "san": "cxd4",
            "from": "c5",
            "to": "d4",
            "fen": "rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
            "caption": "...cxd4."
          },
          {
            "san": "Nxd4",
            "from": "f3",
            "to": "d4",
            "fen": "rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
            "caption": "Axd4."
          },
          {
            "san": "Nf6",
            "from": "g8",
            "to": "f6",
            "fen": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq - 1 5",
            "caption": "...Af6."
          },
          {
            "san": "Nc3",
            "from": "b1",
            "to": "c3",
            "fen": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5",
            "caption": "Ac3."
          },
          {
            "san": "Nc6",
            "from": "b8",
            "to": "c6",
            "fen": "r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 3 6",
            "caption": "...Ac6."
          },
          {
            "san": "Bc4",
            "from": "f1",
            "to": "c4",
            "fen": "r1bqkb1r/pp2pppp/2np1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq - 4 6",
            "caption": "Fc4: Sozin tarzı."
          },
          {
            "san": "g6",
            "from": "g7",
            "to": "g6",
            "fen": "r1bqkb1r/pp2pp1p/2np1np1/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq - 0 7",
            "caption": "...g6?! Ejder kurulumu, ama burada riskli."
          },
          {
            "san": "Nxc6",
            "from": "d4",
            "to": "c6",
            "fen": "r1bqkb1r/pp2pp1p/2Np1np1/8/2B1P3/2N5/PPP2PPP/R1BQK2R b KQkq - 0 7",
            "caption": "Axc6."
          },
          {
            "san": "bxc6",
            "from": "b7",
            "to": "c6",
            "fen": "r1bqkb1r/p3pp1p/2pp1np1/8/2B1P3/2N5/PPP2PPP/R1BQK2R w KQkq - 0 8",
            "caption": "...bxc6."
          },
          {
            "san": "e5",
            "from": "e4",
            "to": "e5",
            "fen": "r1bqkb1r/p3pp1p/2pp1np1/4P3/2B5/2N5/PPP2PPP/R1BQK2R b KQkq - 0 8",
            "caption": "e5! Merkez patlıyor."
          },
          {
            "san": "dxe5",
            "from": "d6",
            "to": "e5",
            "fen": "r1bqkb1r/p3pp1p/2p2np1/4p3/2B5/2N5/PPP2PPP/R1BQK2R w KQkq - 0 9",
            "caption": "...dxe5?? d-hattı açıldı."
          },
          {
            "san": "Bxf7+",
            "from": "c4",
            "to": "f7",
            "fen": "r1bqkb1r/p3pB1p/2p2np1/4p3/8/2N5/PPP2PPP/R1BQK2R b KQkq - 0 9",
            "caption": "Fxf7+! Şah çekiyor."
          },
          {
            "san": "Kxf7",
            "from": "e8",
            "to": "f7",
            "fen": "r1bq1b1r/p3pk1p/2p2np1/4p3/8/2N5/PPP2PPP/R1BQK2R w KQ - 0 10",
            "caption": "...Şxf7."
          },
          {
            "san": "Qxd8",
            "from": "d1",
            "to": "d8",
            "fen": "r1bQ1b1r/p3pk1p/2p2np1/4p3/8/2N5/PPP2PPP/R1B1K2R b KQ - 0 10",
            "caption": "Vxd8: vezir düştü."
          }
        ],
        "lesson": "Sicilya'da Fc4 varken ...g6 sonrası e5 hamlesine ...dxe5 ile cevap verme.",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      },
      {
        "id": "CARO_BOGULMUS_01",
        "category": "yari-acik",
        "title": "Caro-Kann Boğulmuş Mat Tuzağı",
        "summary": "Caro-Kann'da siyah ...Agf6?? oynarsa beyaz at d6'da boğulmuş mat yapar.",
        "keywords": [
          "bogulmus mat",
          "bogulmus",
          "smothered",
          "smothered mate",
          "ad6",
          "nd6",
          "ad6#",
          "nd6#",
          "agf6",
          "ngf6",
          "caro tuzagi"
        ],
        "moves": [
          {
            "san": "e4",
            "from": "e2",
            "to": "e4",
            "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
            "caption": "e4."
          },
          {
            "san": "c6",
            "from": "c7",
            "to": "c6",
            "fen": "rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
            "caption": "...c6: Caro-Kann."
          },
          {
            "san": "d4",
            "from": "d2",
            "to": "d4",
            "fen": "rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2",
            "caption": "d4."
          },
          {
            "san": "d5",
            "from": "d7",
            "to": "d5",
            "fen": "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",
            "caption": "...d5."
          },
          {
            "san": "Nc3",
            "from": "b1",
            "to": "c3",
            "fen": "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq - 1 3",
            "caption": "Ac3."
          },
          {
            "san": "dxe4",
            "from": "d5",
            "to": "e4",
            "fen": "rnbqkbnr/pp2pppp/2p5/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq - 0 4",
            "caption": "...dxe4."
          },
          {
            "san": "Nxe4",
            "from": "c3",
            "to": "e4",
            "fen": "rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq - 0 4",
            "caption": "Axe4."
          },
          {
            "san": "Nd7",
            "from": "b8",
            "to": "d7",
            "fen": "r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq - 1 5",
            "caption": "...Ad7."
          },
          {
            "san": "Qe2",
            "from": "d1",
            "to": "e2",
            "fen": "r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP1QPPP/R1B1KBNR b KQkq - 2 5",
            "caption": "Ve2!? Masum görünen, tuzak kuran bir hamle."
          },
          {
            "san": "Ngf6",
            "from": "g8",
            "to": "f6",
            "fen": "r1bqkb1r/pp1npppp/2p2n2/8/3PN3/8/PPP1QPPP/R1B1KBNR w KQkq - 3 6",
            "caption": "...Agf6?? Doğal gelişim hamlesi..."
          },
          {
            "san": "Nd6#",
            "from": "e4",
            "to": "d6",
            "fen": "r1bqkb1r/pp1npppp/2pN1n2/8/3P4/8/PPP1QPPP/R1B1KBNR b KQkq - 4 6",
            "caption": "Ad6#! e7 piyonu çivili, şah kendi taşlarıyla boğuldu."
          }
        ],
        "lesson": "Kendi şahının etrafını taşlarınla kapatma. Ve2 varken e7 piyonu çivilidir.",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      },
      {
        "id": "FALLBACK_01",
        "category": "fallback",
        "title": "Bu soruyu tanımadım",
        "summary": "Sorunu katalogdaki bir tuzakla eşleştiremedim. Tuzak adını, açılışı veya hamleleri (ör. 'Vh5 Fc4') yazmayı dene.",
        "keywords": [],
        "moves": [],
        "lesson": "Örnek sorular: 'Çoban matından nasıl korunurum?', 'Kızarmış ciğer nedir?', 'Caro-Kann'da hangi tuzak var?'",
        "start_fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      }
    ]
  };
  g.SATRANC_CATALOG = DATA;
  if (typeof module !== "undefined" && module.exports) module.exports = DATA;
})(typeof globalThis !== "undefined" ? globalThis : this);
