/* ==========================================================================
   Öğütlerle Yol Arkadaşım — 4 Etkileşimli Oyun ve Rozet Sistemi
   1. Mısra Eşleştirme (6 tur)
   2. Beyit–Anlam Eşleştirme (6 tur)
   3. Kelime Avı (7×7 dokunma dostu ızgara — ilk harf → son harf seçimi)
   4. Bilgi Yarışması (10 soru)
   Tüm ilerleme ve rozetler yalnızca localStorage'da (hata korumalı) tutulur.
   ========================================================================== */

window.Oyunlar = (function () {
  'use strict';

  var Y = window.Yardimci;
  var TUR_SAYISI = 6;
  var IZGARA_BOYUT = 7;

  var ilerleme = {
    tamamlananOyunlar: [], // ['misra', 'anlam', 'kelime', 'quiz']
    enIyiQuiz: 0,
    tamPuanEslestirme: false,
    rozetler: []
  };

  var aktifOyun = 'misra';

  // Mısra / Anlam / Değer eşleştirme ve bilgi yarışması durumu
  var misraDurum = { sorular: [], idx: 0, puan: 0 };
  var anlamDurum = { sorular: [], idx: 0, puan: 0 };
  var degerDurum = { sorular: [], idx: 0, puan: 0 };
  var quizDurum = { idx: 0, puan: 0 };

  // Kelime avı durumu
  var kelimeDurum = {
    izgara: [],
    kelimeler: [], // { goster, bul, anlam, hucreler: ['r_c'], bulundu: false }
    seciliBas: null
  };

  function karistir(dizi) {
    var k = dizi.slice();
    for (var i = k.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = k[i];
      k[i] = k[j];
      k[j] = tmp;
    }
    return k;
  }

  function ilerlemeYukle() {
    var kayitli = Y.guvenliOku('oyun_ilerleme', null);
    if (kayitli && typeof kayitli === 'object') {
      ilerleme.tamamlananOyunlar = Array.isArray(kayitli.tamamlananOyunlar) ? kayitli.tamamlananOyunlar : [];
      ilerleme.enIyiQuiz = Number(kayitli.enIyiQuiz) || 0;
      ilerleme.tamPuanEslestirme = Boolean(kayitli.tamPuanEslestirme);
      ilerleme.rozetler = Array.isArray(kayitli.rozetler) ? kayitli.rozetler : [];
    }
  }

  function ilerlemeKaydet() {
    Y.guvenliYaz('oyun_ilerleme', ilerleme);
  }

  function rozetIkon(tip) {
    if (tip === 'kalem') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
    if (tip === 'divit') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3c3 2 6 6 6 10a6 6 0 1 1-12 0c0-4 3-8 6-10Z"/></svg>';
    if (tip === 'hattat') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h16"/><path d="M12 4l4 8-4 4-4-4 4-8Z"/></svg>';
    if (tip === 'yildiz') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15 9 22 9 16.5 14 18.5 21 12 17 5.5 21 7.5 14 2 9 9 9 12 2"/></svg>';
    if (tip === 'terazi') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v18M5 7h14M5 7l-3 7h6l-3-7Zm14 0l-3 7h6l-3-7Z"/></svg>';
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';
  }

  function rozetleriKontrolEt() {
    var ikilemSayi = window.IkilemOyunu ? window.IkilemOyunu.tamamlanmaSayisi() : 0;
    var yeniAcilanlar = [];

    function ver(id, ad) {
      if (ilerleme.rozetler.indexOf(id) === -1) {
        ilerleme.rozetler.push(id);
        yeniAcilanlar.push(ad);
      }
    }

    if (ilerleme.tamamlananOyunlar.length >= 1 || ikilemSayi >= 1) ver('kalem', 'Kalem');
    if (ilerleme.tamamlananOyunlar.length >= 2) ver('divit', 'Divit');
    if (ilerleme.enIyiQuiz >= 11) ver('hattat', 'Hattat');
    if (ilerleme.tamPuanEslestirme) ver('hafiz', 'Söz Üstadı');
    if (ilerleme.tamamlananOyunlar.indexOf('deger') !== -1) ver('arif', 'Ârif');
    if (ikilemSayi >= 10) ver('hakim', 'Hakîm');
    if (ilerleme.tamamlananOyunlar.length >= 5) ver('muellif', 'Müellif');

    ilerlemeKaydet();
    rozetleriCiz();
    if (yeniAcilanlar.length) {
      Y.bildirimGoster('Yeni rozet kazanıldı: ' + yeniAcilanlar.join(', ') + '!');
    }
  }

  function oyunTamamlandiIsaretle(oyunId) {
    if (ilerleme.tamamlananOyunlar.indexOf(oyunId) === -1) {
      ilerleme.tamamlananOyunlar.push(oyunId);
    }
    rozetleriKontrolEt();
  }

  function rozetleriCiz() {
    var alan = document.getElementById('rozetVitrini');
    if (!alan || !window.OYUNLAR_VERI) return;
    alan.innerHTML = window.OYUNLAR_VERI.rozetler.map(function (r) {
      var kazanildi = ilerleme.rozetler.indexOf(r.id) !== -1;
      return (
        '<div class="rozet-kart' + (kazanildi ? ' kazanildi' : '') + '">' +
          '<div class="rozet-simge" aria-hidden="true">' + rozetIkon(r.ikon) + '</div>' +
          '<strong>' + Y.htmlKacis(r.ad) + '</strong>' +
          '<small>' + Y.htmlKacis(r.aciklama) + '</small>' +
          '<span class="rozet-durum">' + (kazanildi ? 'Kazanıldı' : 'Kilitli') + '</span>' +
        '</div>'
      );
    }).join('');
  }

  /* ==================== 1. MISRA EŞLEŞTİRME ==================== */
  function misraBaslat() {
    var havuz = window.Kutuphane.tumBeyitleriGetir().filter(function (b) {
      return b.misra1.length >= 16 && b.misra2.length >= 16;
    });
    var secilen = karistir(havuz).slice(0, TUR_SAYISI);
    misraDurum.sorular = secilen.map(function (dogru) {
      var celdiriciler = karistir(havuz.filter(function (x) {
        return x.no !== dogru.no && x.misra1 !== dogru.misra1 && x.misra2 !== dogru.misra2;
      })).slice(0, 2);
      var secenekler = karistir([
        { metin: dogru.misra2, dogruMu: true },
        { metin: celdiriciler[0].misra2, dogruMu: false },
        { metin: celdiriciler[1].misra2, dogruMu: false }
      ]);
      return { beyit: dogru, secenekler: secenekler };
    });
    misraDurum.idx = 0;
    misraDurum.puan = 0;
    misraCiz();
  }

  function misraCiz() {
    var alan = document.getElementById('oyunAlani');
    if (!alan) return;
    if (misraDurum.idx >= misraDurum.sorular.length) {
      if (misraDurum.puan === TUR_SAYISI) ilerleme.tamPuanEslestirme = true;
      oyunTamamlandiIsaretle('misra');
      var adNot = (window.Profil && window.Profil.adGetir && window.Profil.adGetir()) ? (', ' + Y.htmlKacis(window.Profil.adGetir())) : '';
      alan.innerHTML =
        '<div class="yazma-kart oyun-bitis">' +
          '<span class="bolum-etiket">Tamamlandı</span>' +
          '<h3>Mısra Eşleştirme Sonucu: ' + misraDurum.puan + ' / ' + TUR_SAYISI + '</h3>' +
          '<p>Harika bir deneme' + adNot + '! Farklı beyitlerle tekrar oynayarak bilgini pekiştirebilirsin.</p>' +
          '<button type="button" class="btn btn-lacivert" id="misraTekrarBtn">Yeniden Oyna</button>' +
        '</div>';
      document.getElementById('misraTekrarBtn').addEventListener('click', misraBaslat);
      return;
    }

    var s = misraDurum.sorular[misraDurum.idx];
    alan.innerHTML =
      '<div class="yazma-kart">' +
        '<div class="oyun-ust-bilgi">' +
          '<span class="bolum-etiket" style="margin:0;">Soru ' + (misraDurum.idx + 1) + ' / ' + TUR_SAYISI + '</span>' +
          '<strong>Puan: ' + misraDurum.puan + '</strong>' +
        '</div>' +
        '<p class="oyun-yonerge">Aşağıdaki ilk mısrayı tamamlayan ikinci mısrayı seçin <small>(Rehber notu · Beyit ' + s.beyit.no + ' — ' + Y.htmlKacis(s.beyit.bahisAd) + ')</small>:</p>' +
        '<div class="oyun-soru-beyit">' + Y.htmlKacis(s.beyit.misra1) + '</div>' +
        '<div class="oyun-secenekler" id="misraSecenekler">' +
          s.secenekler.map(function (sec, i) {
            return '<button type="button" class="oyun-sec-btn" data-misra-sec="' + i + '">' + Y.htmlKacis(sec.metin) + '</button>';
          }).join('') +
        '</div>' +
        '<div id="misraGeriBildirim" class="oyun-geri-bildirim" hidden></div>' +
      '</div>';

    var btns = alan.querySelectorAll('[data-misra-sec]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var idx = Number(this.getAttribute('data-misra-sec'));
        misraCevapla(idx);
      });
    }
  }

  function misraCevapla(secIdx) {
    var s = misraDurum.sorular[misraDurum.idx];
    var btns = document.querySelectorAll('#misraSecenekler [data-misra-sec]');
    var dogruIdx = -1;
    for (var i = 0; i < s.secenekler.length; i++) {
      if (s.secenekler[i].dogruMu) dogruIdx = i;
      btns[i].disabled = true;
    }
    var bildi = secIdx === dogruIdx;
    if (bildi) misraDurum.puan += 1;
    btns[dogruIdx].classList.add('dogru');
    if (!bildi) btns[secIdx].classList.add('yanlis');

    var fb = document.getElementById('misraGeriBildirim');
    fb.hidden = false;
    fb.innerHTML =
      '<p style="margin:0 0 6px;"><strong>' + (bildi ? 'Doğru!' : 'Bu kez olmadı.') + '</strong> ' +
        'Beyit ' + s.beyit.no + ' (' + Y.htmlKacis(s.beyit.bahisAd) + ') — Günümüz Türkçesi: ' + Y.htmlKacis(s.beyit.gunumuz_turkcesi) +
      '</p>' +
      '<button type="button" class="btn btn-lacivert btn-kucuk" id="misraDevamBtn">' +
        (misraDurum.idx + 1 === TUR_SAYISI ? 'Sonucu Gör' : 'Sonraki →') +
      '</button>';
    document.getElementById('misraDevamBtn').addEventListener('click', function () {
      misraDurum.idx += 1;
      misraCiz();
    });
  }

  /* ==================== 2. BEYİT–ANLAM EŞLEŞTİRME ==================== */
  function anlamBaslat() {
    var havuz = window.Kutuphane.tumBeyitleriGetir().filter(function (b) {
      return b.gunumuz_turkcesi.length >= 25 && b.gunumuz_turkcesi.length <= 150 && b.gunumuz_turkcesi.indexOf('...') === -1;
    });
    var secilen = karistir(havuz).slice(0, TUR_SAYISI);
    anlamDurum.sorular = secilen.map(function (dogru) {
      var digerleri = karistir(havuz.filter(function (x) {
        return x.no !== dogru.no && x.bahisIndex !== dogru.bahisIndex && x.misra1 !== dogru.misra1 && x.gunumuz_turkcesi !== dogru.gunumuz_turkcesi;
      })).slice(0, 2);
      var secenekler = karistir([
        { metin: dogru.gunumuz_turkcesi, dogruMu: true },
        { metin: digerleri[0].gunumuz_turkcesi, dogruMu: false },
        { metin: digerleri[1].gunumuz_turkcesi, dogruMu: false }
      ]);
      return { beyit: dogru, secenekler: secenekler };
    });
    anlamDurum.idx = 0;
    anlamDurum.puan = 0;
    anlamCiz();
  }

  function anlamCiz() {
    var alan = document.getElementById('oyunAlani');
    if (!alan) return;
    if (anlamDurum.idx >= anlamDurum.sorular.length) {
      if (anlamDurum.puan === TUR_SAYISI) ilerleme.tamPuanEslestirme = true;
      oyunTamamlandiIsaretle('anlam');
      alan.innerHTML =
        '<div class="yazma-kart oyun-bitis">' +
          '<span class="bolum-etiket">Tamamlandı</span>' +
          '<h3>Beyit–Anlam Eşleştirme Sonucu: ' + anlamDurum.puan + ' / ' + TUR_SAYISI + '</h3>' +
          '<p>Osmanlıca ifadeleri anlamlarıyla eşleştirme becerin gelişiyor.</p>' +
          '<button type="button" class="btn btn-lacivert" id="anlamTekrarBtn">Yeniden Oyna</button>' +
        '</div>';
      document.getElementById('anlamTekrarBtn').addEventListener('click', anlamBaslat);
      return;
    }

    var s = anlamDurum.sorular[anlamDurum.idx];
    alan.innerHTML =
      '<div class="yazma-kart">' +
        '<div class="oyun-ust-bilgi">' +
          '<span class="bolum-etiket" style="margin:0;">Soru ' + (anlamDurum.idx + 1) + ' / ' + TUR_SAYISI + '</span>' +
          '<strong>Puan: ' + anlamDurum.puan + '</strong>' +
        '</div>' +
        '<p class="oyun-yonerge">Bu beytin günümüz Türkçesi karşılığı hangisidir? <small>(Beyit ' + s.beyit.no + ' — ' + Y.htmlKacis(s.beyit.bahisAd) + ')</small></p>' +
        '<div class="oyun-soru-beyit">' + Y.htmlKacis(s.beyit.misra1) + '<br>' + Y.htmlKacis(s.beyit.misra2) + '</div>' +
        '<div class="oyun-secenekler" id="anlamSecenekler">' +
          s.secenekler.map(function (sec, i) {
            return '<button type="button" class="oyun-sec-btn oyun-sec-duz" data-anlam-sec="' + i + '">' + Y.htmlKacis(sec.metin) + '</button>';
          }).join('') +
        '</div>' +
        '<div id="anlamGeriBildirim" class="oyun-geri-bildirim" hidden></div>' +
      '</div>';

    var btns = alan.querySelectorAll('[data-anlam-sec]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        anlamCevapla(Number(this.getAttribute('data-anlam-sec')));
      });
    }
  }

  function anlamCevapla(secIdx) {
    var s = anlamDurum.sorular[anlamDurum.idx];
    var btns = document.querySelectorAll('#anlamSecenekler [data-anlam-sec]');
    var dogruIdx = -1;
    for (var i = 0; i < s.secenekler.length; i++) {
      if (s.secenekler[i].dogruMu) dogruIdx = i;
      btns[i].disabled = true;
    }
    var bildi = secIdx === dogruIdx;
    if (bildi) anlamDurum.puan += 1;
    btns[dogruIdx].classList.add('dogru');
    if (!bildi) btns[secIdx].classList.add('yanlis');

    var fb = document.getElementById('anlamGeriBildirim');
    fb.hidden = false;
    fb.innerHTML =
      '<p style="margin:0 0 6px;"><strong>' + (bildi ? 'Doğru!' : 'Yaklaştın!') + '</strong> Beyit ' + s.beyit.no + ' (' + Y.htmlKacis(s.beyit.bahisAd) + ').</p>' +
      '<button type="button" class="btn btn-lacivert btn-kucuk" id="anlamDevamBtn">' +
        (anlamDurum.idx + 1 === TUR_SAYISI ? 'Sonucu Gör' : 'Sonraki →') +
      '</button>';
    document.getElementById('anlamDevamBtn').addEventListener('click', function () {
      anlamDurum.idx += 1;
      anlamCiz();
    });
  }

  /* ==================== 3. KELİME AVI (7×7 DOKUNMA DOSTU) ==================== */
  var TR_ALFABE = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
  var YONLER = [
    [0, 1],  // yatay sağa
    [1, 0],  // dikey aşağı
    [1, 1]   // çapraz sağ-aşağı
  ];

  function kelimeAviBaslat() {
    var secilenler = karistir(window.OYUNLAR_VERI.kelimeAviHavuzu).slice(0, 5);
    var grid = [];
    for (var r = 0; r < IZGARA_BOYUT; r++) {
      grid[r] = [];
      for (var c = 0; c < IZGARA_BOYUT; c++) grid[r][c] = '';
    }

    var yerlestirilenler = [];
    secilenler.forEach(function (w) {
      var harfler = w.bul;
      var konuldu = false;
      for (var deneme = 0; deneme < 80 && !konuldu; deneme++) {
        var yon = YONLER[Math.floor(Math.random() * YONLER.length)];
        var dr = yon[0];
        var dc = yon[1];
        var maxR = IZGARA_BOYUT - dr * (harfler.length - 1);
        var maxC = IZGARA_BOYUT - dc * (harfler.length - 1);
        if (maxR <= 0 || maxC <= 0) continue;
        var sr = Math.floor(Math.random() * maxR);
        var sc = Math.floor(Math.random() * maxC);

        var uygun = true;
        var hucreler = [];
        for (var i = 0; i < harfler.length; i++) {
          var rr = sr + dr * i;
          var cc = sc + dc * i;
          if (grid[rr][cc] !== '' && grid[rr][cc] !== harfler[i]) {
            uygun = false;
            break;
          }
          hucreler.push(rr + '_' + cc);
        }
        if (uygun) {
          for (var j = 0; j < harfler.length; j++) {
            grid[sr + dr * j][sc + dc * j] = harfler[j];
          }
          yerlestirilenler.push({
            goster: w.goster,
            bul: w.bul,
            anlam: w.anlam,
            hucreler: hucreler,
            bulundu: false
          });
          konuldu = true;
        }
      }
    });

    for (var rr2 = 0; rr2 < IZGARA_BOYUT; rr2++) {
      for (var cc2 = 0; cc2 < IZGARA_BOYUT; cc2++) {
        if (grid[rr2][cc2] === '') {
          grid[rr2][cc2] = TR_ALFABE[Math.floor(Math.random() * TR_ALFABE.length)];
        }
      }
    }

    kelimeDurum.izgara = grid;
    kelimeDurum.kelimeler = yerlestirilenler;
    kelimeDurum.seciliBas = null;
    kelimeAviCiz();
  }

  function hucreBulunduMu(anahtar) {
    for (var i = 0; i < kelimeDurum.kelimeler.length; i++) {
      if (kelimeDurum.kelimeler[i].bulundu && kelimeDurum.kelimeler[i].hucreler.indexOf(anahtar) !== -1) {
        return true;
      }
    }
    return false;
  }

  function kelimeAviCiz() {
    var alan = document.getElementById('oyunAlani');
    if (!alan) return;
    var bulunanSayi = kelimeDurum.kelimeler.filter(function (k) { return k.bulundu; }).length;
    var hepsiBulundu = bulunanSayi === kelimeDurum.kelimeler.length && kelimeDurum.kelimeler.length > 0;

    if (hepsiBulundu) {
      oyunTamamlandiIsaretle('kelime');
    }

    var hucreHtml = '';
    for (var r = 0; r < IZGARA_BOYUT; r++) {
      for (var c = 0; c < IZGARA_BOYUT; c++) {
        var key = r + '_' + c;
        var bulundu = hucreBulunduMu(key);
        var secili = kelimeDurum.seciliBas === key;
        hucreHtml +=
          '<button type="button" class="ka-hucre' + (bulundu ? ' bulundu' : '') + (secili ? ' secili' : '') + '" data-ka-r="' + r + '" data-ka-c="' + c + '" aria-label="Satır ' + (r + 1) + ' Sütun ' + (c + 1) + ' harf ' + kelimeDurum.izgara[r][c] + '">' +
            kelimeDurum.izgara[r][c] +
          '</button>';
      }
    }

    var listeHtml = kelimeDurum.kelimeler.map(function (k) {
      return (
        '<li class="ka-kelime-oge' + (k.bulundu ? ' bulundu' : '') + '">' +
          '<strong>' + Y.htmlKacis(k.goster) + (k.bulundu ? ' ✓' : '') + '</strong>' +
          '<small>' + Y.htmlKacis(k.anlam) + '</small>' +
        '</li>'
      );
    }).join('');

    alan.innerHTML =
      '<div class="yazma-kart">' +
        '<div class="oyun-ust-bilgi">' +
          '<span class="bolum-etiket" style="margin:0;">Bulunan: ' + bulunanSayi + ' / ' + kelimeDurum.kelimeler.length + '</span>' +
          '<button type="button" class="btn btn-cerceveli btn-kucuk" id="kaYeniBtn">Yeni Tablo</button>' +
        '</div>' +
        '<p class="oyun-yonerge">Kelimeler soldan sağa, yukarıdan aşağıya veya çapraz gizlenmiştir. Bir kelimenin <strong>ilk harfine</strong>, sonra <strong>son harfine</strong> dokunun.</p>' +
        (hepsiBulundu ? '<div class="rehber-notu" style="margin-bottom:10px;"><strong>Tebrikler!</strong> Tüm kelimeleri buldun!</div>' : '') +
        '<div class="ka-izgara" style="grid-template-columns:repeat(' + IZGARA_BOYUT + ', minmax(0, 1fr));">' + hucreHtml + '</div>' +
        '<ul class="ka-kelime-liste">' + listeHtml + '</ul>' +
      '</div>';

    document.getElementById('kaYeniBtn').addEventListener('click', kelimeAviBaslat);
    var btns = alan.querySelectorAll('[data-ka-r]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var rr = Number(this.getAttribute('data-ka-r'));
        var cc = Number(this.getAttribute('data-ka-c'));
        kelimeHucreTikla(rr, cc);
      });
    }
  }

  function kelimeHucreTikla(r, c) {
    var key = r + '_' + c;
    if (!kelimeDurum.seciliBas) {
      kelimeDurum.seciliBas = key;
      kelimeAviCiz();
      return;
    }

    if (kelimeDurum.seciliBas === key) {
      kelimeDurum.seciliBas = null;
      kelimeAviCiz();
      return;
    }

    var bas = kelimeDurum.seciliBas.split('_');
    var sr = Number(bas[0]);
    var sc = Number(bas[1]);
    var dr = r - sr;
    var dc = c - sc;

    var eslesme = false;
    var adimSay = Math.max(Math.abs(dr), Math.abs(dc));
    var duzMu = (dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc));

    if (duzMu && adimSay > 0) {
      var stepR = dr === 0 ? 0 : (dr > 0 ? 1 : -1);
      var stepC = dc === 0 ? 0 : (dc > 0 ? 1 : -1);
      var okunan = '';
      var ters = '';
      for (var i = 0; i <= adimSay; i++) {
        okunan += kelimeDurum.izgara[sr + stepR * i][sc + stepC * i];
      }
      ters = okunan.split('').reverse().join('');

      for (var k = 0; k < kelimeDurum.kelimeler.length; k++) {
        var w = kelimeDurum.kelimeler[k];
        if (!w.bulundu && (w.bul === okunan || w.bul === ters)) {
          w.bulundu = true;
          eslesme = true;
          Y.bildirimGoster(w.goster + ' bulundu!');
          break;
        }
      }
    }

    if (!eslesme) {
      Y.bildirimGoster('Bu seçim listedeki bir kelimeyle eşleşmedi.');
    }
    kelimeDurum.seciliBas = null;
    kelimeAviCiz();
  }

  /* ==================== BAŞLANGIÇ SORUSU (HAYRİYYE'Yİ TANIYALIM) ==================== */
  function girisSorusuCiz() {
    var kont = document.getElementById('oyunGirisSorusu');
    var q = window.OYUNLAR_VERI && window.OYUNLAR_VERI.girisSorusu;
    if (!kont || !q) return;

    kont.innerHTML =
      '<div class="yazma-kart oyun-giris-kart">' +
        '<div class="oyun-ust-bilgi">' +
          '<span class="bolum-etiket" style="margin:0;">Başlangıç Sorusu</span>' +
          '<small style="color:var(--metin-soluk);">Rehber notu</small>' +
        '</div>' +
        '<p class="oyun-yonerge" style="font-size:1.02rem;color:var(--lacivert);font-weight:700;">' + Y.htmlKacis(q.soru) + '</p>' +
        '<div class="oyun-secenekler" id="girisSoruSecenekler">' +
          q.secenekler.map(function (sec, i) {
            return '<button type="button" class="oyun-sec-btn oyun-sec-duz" data-giris-soru-sec="' + i + '">' + Y.htmlKacis(sec) + '</button>';
          }).join('') +
        '</div>' +
        '<div id="girisSoruGeriBildirim" class="oyun-geri-bildirim" hidden></div>' +
      '</div>';

    var btns = kont.querySelectorAll('[data-giris-soru-sec]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var secIdx = Number(this.getAttribute('data-giris-soru-sec'));
        for (var j = 0; j < btns.length; j++) btns[j].disabled = true;
        var bildi = secIdx === q.dogru;
        btns[q.dogru].classList.add('dogru');
        if (!bildi) btns[secIdx].classList.add('yanlis');
        var fb = document.getElementById('girisSoruGeriBildirim');
        if (fb) {
          fb.hidden = false;
          fb.innerHTML =
            '<p style="margin:0;"><strong>' + (bildi ? 'Harika başlangıç!' : 'Küçük bir hatırlatma:') + '</strong> ' + Y.htmlKacis(q.aciklama) + '</p>';
        }
      });
    }
  }

  /* ==================== 5. DEĞER EŞLEŞTİRME (HANGİ DEĞER?) ==================== */
  function degerBaslat() {
    var etVeri = window.DEGER_ETIKETLERI;
    if (!etVeri || !etVeri.degerler || !etVeri.beyitEtiketleri) return;
    var degerHarita = {};
    etVeri.degerler.forEach(function (d) { degerHarita[d.id] = d; });

    var havuz = window.Kutuphane.tumBeyitleriGetir().filter(function (b) {
      var list = etVeri.beyitEtiketleri[b.no];
      return list && list.length > 0 && degerHarita[list[0]];
    });

    var secilen = karistir(havuz).slice(0, TUR_SAYISI);
    degerDurum.sorular = secilen.map(function (b) {
      var dogruId = etVeri.beyitEtiketleri[b.no][0];
      var beyitEtiketSet = etVeri.beyitEtiketleri[b.no];
      var digerDegerler = karistir(etVeri.degerler.filter(function (d) {
        return beyitEtiketSet.indexOf(d.id) === -1;
      })).slice(0, 2);
      var secenekler = karistir([
        { ad: degerHarita[dogruId].ad, dogruMu: true },
        { ad: digerDegerler[0].ad, dogruMu: false },
        { ad: digerDegerler[1].ad, dogruMu: false }
      ]);
      return { beyit: b, dogruAd: degerHarita[dogruId].ad, secenekler: secenekler };
    });
    degerDurum.idx = 0;
    degerDurum.puan = 0;
    degerCiz();
  }

  function degerCiz() {
    var alan = document.getElementById('oyunAlani');
    if (!alan) return;
    if (degerDurum.idx >= degerDurum.sorular.length) {
      oyunTamamlandiIsaretle('deger');
      var adNot = (window.Profil && window.Profil.adGetir && window.Profil.adGetir()) ? (', ' + Y.htmlKacis(window.Profil.adGetir())) : '';
      alan.innerHTML =
        '<div class="yazma-kart oyun-bitis">' +
          '<span class="bolum-etiket">Tamamlandı</span>' +
          '<h3>Hangi Değer? Sonucu: ' + degerDurum.puan + ' / ' + TUR_SAYISI + '</h3>' +
          '<p>Beyitlerdeki temel değerleri başarıyla ayırt ettin' + adNot + '! <strong>Ârif</strong> rozetin açıldı.</p>' +
          '<button type="button" class="btn btn-lacivert" id="degerTekrarBtn">Yeniden Oyna</button>' +
        '</div>';
      document.getElementById('degerTekrarBtn').addEventListener('click', degerBaslat);
      return;
    }

    var s = degerDurum.sorular[degerDurum.idx];
    alan.innerHTML =
      '<div class="yazma-kart">' +
        '<div class="oyun-ust-bilgi">' +
          '<span class="bolum-etiket" style="margin:0;">Soru ' + (degerDurum.idx + 1) + ' / ' + TUR_SAYISI + '</span>' +
          '<strong>Puan: ' + degerDurum.puan + '</strong>' +
        '</div>' +
        '<p class="oyun-yonerge">Aşağıdaki beyit öncelikle hangi değer başlığıyla ilgilidir? <small>(Beyit ' + s.beyit.no + ' — ' + Y.htmlKacis(s.beyit.bahisAd) + ')</small></p>' +
        '<div class="oyun-soru-beyit">' + Y.htmlKacis(s.beyit.misra1) + '<br>' + Y.htmlKacis(s.beyit.misra2) + '</div>' +
        '<p style="margin:0 0 10px;font-size:0.88rem;color:var(--metin-ikincil);text-align:center;"><em>' + Y.htmlKacis(s.beyit.gunumuz_turkcesi) + '</em></p>' +
        '<div class="oyun-secenekler" id="degerSecenekler">' +
          s.secenekler.map(function (sec, i) {
            return '<button type="button" class="oyun-sec-btn oyun-sec-duz" data-deger-sec="' + i + '">' + Y.htmlKacis(sec.ad) + '</button>';
          }).join('') +
        '</div>' +
        '<div id="degerGeriBildirim" class="oyun-geri-bildirim" hidden></div>' +
      '</div>';

    var btns = alan.querySelectorAll('[data-deger-sec]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var secIdx = Number(this.getAttribute('data-deger-sec'));
        var dogruIdx = -1;
        for (var j = 0; j < s.secenekler.length; j++) {
          if (s.secenekler[j].dogruMu) dogruIdx = j;
          btns[j].disabled = true;
        }
        var bildi = secIdx === dogruIdx;
        if (bildi) degerDurum.puan += 1;
        btns[dogruIdx].classList.add('dogru');
        if (!bildi) btns[secIdx].classList.add('yanlis');
        var fb = document.getElementById('degerGeriBildirim');
        fb.hidden = false;
        fb.innerHTML =
          '<p style="margin:0 0 6px;"><strong>' + (bildi ? 'Doğru!' : 'Güzel deneme!') + '</strong> Bu beyit <strong>' + Y.htmlKacis(s.dogruAd) + '</strong> değeriyle ilişkilidir.</p>' +
          '<button type="button" class="btn btn-lacivert btn-kucuk" id="degerDevamBtn">' +
            (degerDurum.idx + 1 === TUR_SAYISI ? 'Sonucu Gör' : 'Sonraki →') +
          '</button>';
        document.getElementById('degerDevamBtn').addEventListener('click', function () {
          degerDurum.idx += 1;
          degerCiz();
        });
      });
    }
  }

  /* ==================== 4. BİLGİ YARIŞMASI (15 SORU) ==================== */
  function quizBaslat() {
    quizDurum.idx = 0;
    quizDurum.puan = 0;
    quizCiz();
  }

  function quizCiz() {
    var alan = document.getElementById('oyunAlani');
    var sorular = window.OYUNLAR_VERI.bilgiYarismasi;
    if (!alan || !sorular) return;

    if (quizDurum.idx >= sorular.length) {
      if (quizDurum.puan > ilerleme.enIyiQuiz) ilerleme.enIyiQuiz = quizDurum.puan;
      oyunTamamlandiIsaretle('quiz');
      var qAdNot = (window.Profil && window.Profil.adGetir && window.Profil.adGetir()) ? (' ' + Y.htmlKacis(window.Profil.adGetir())) : '';
      alan.innerHTML =
        '<div class="yazma-kart oyun-bitis">' +
          '<span class="bolum-etiket">Yarışma Tamamlandı</span>' +
          '<h3>Bilgi Yarışması Sonucu: ' + quizDurum.puan + ' / ' + sorular.length + '</h3>' +
          '<p>' +
            (quizDurum.puan >= 11
              ? 'Muhteşem' + qAdNot + '! <strong>Hattat</strong> rozetini kazanmaya hak kazandın.'
              : 'Çok güzel ilerledin' + qAdNot + '! 11 ve üzeri doğruyla <strong>Hattat</strong> rozetini açabilirsin.') +
          '</p>' +
          '<button type="button" class="btn btn-lacivert" id="quizTekrarBtn">Yeniden Başla</button>' +
        '</div>';
      document.getElementById('quizTekrarBtn').addEventListener('click', quizBaslat);
      return;
    }

    var q = sorular[quizDurum.idx];
    alan.innerHTML =
      '<div class="yazma-kart">' +
        '<div class="oyun-ust-bilgi">' +
          '<span class="bolum-etiket" style="margin:0;">Soru ' + (quizDurum.idx + 1) + ' / ' + sorular.length + '</span>' +
          '<strong>Puan: ' + quizDurum.puan + '</strong>' +
        '</div>' +
        '<p class="oyun-yonerge" style="font-size:1.02rem;color:var(--lacivert);font-weight:700;">' + Y.htmlKacis(q.soru) + ' <small style="font-weight:400;color:var(--metin-soluk);">(Rehber notu)</small></p>' +
        '<div class="oyun-secenekler" id="quizSecenekler">' +
          q.secenekler.map(function (sec, i) {
            return '<button type="button" class="oyun-sec-btn oyun-sec-duz" data-quiz-oyun-sec="' + i + '">' + Y.htmlKacis(sec) + '</button>';
          }).join('') +
        '</div>' +
        '<div id="quizGeriBildirim" class="oyun-geri-bildirim" hidden></div>' +
      '</div>';

    var btns = alan.querySelectorAll('[data-quiz-oyun-sec]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        quizCevapla(Number(this.getAttribute('data-quiz-oyun-sec')));
      });
    }
  }

  function quizCevapla(secIdx) {
    var sorular = window.OYUNLAR_VERI.bilgiYarismasi;
    var q = sorular[quizDurum.idx];
    var btns = document.querySelectorAll('#quizSecenekler [data-quiz-oyun-sec]');
    for (var i = 0; i < btns.length; i++) btns[i].disabled = true;

    var bildi = secIdx === q.dogru;
    if (bildi) quizDurum.puan += 1;
    btns[q.dogru].classList.add('dogru');
    if (!bildi) btns[secIdx].classList.add('yanlis');

    var fb = document.getElementById('quizGeriBildirim');
    fb.hidden = false;
    fb.innerHTML =
      '<p style="margin:0 0 6px;"><strong>' + (bildi ? 'Doğru!' : 'Yanlış.') + '</strong> ' + Y.htmlKacis(q.aciklama) + '</p>' +
      '<button type="button" class="btn btn-lacivert btn-kucuk" id="quizDevamBtn">' +
        (quizDurum.idx + 1 === sorular.length ? 'Sonucu Gör' : 'Sonraki Soru →') +
      '</button>';
    document.getElementById('quizDevamBtn').addEventListener('click', function () {
      quizDurum.idx += 1;
      quizCiz();
    });
  }

  function oyunSec(id) {
    aktifOyun = id;
    var sekmeBtnler = document.querySelectorAll('[data-oyun-sec]');
    for (var i = 0; i < sekmeBtnler.length; i++) {
      var aktif = sekmeBtnler[i].getAttribute('data-oyun-sec') === id;
      sekmeBtnler[i].classList.toggle('aktif', aktif);
      sekmeBtnler[i].setAttribute('aria-pressed', aktif ? 'true' : 'false');
    }
    if (id === 'misra') misraBaslat();
    else if (id === 'anlam') anlamBaslat();
    else if (id === 'deger') degerBaslat();
    else if (id === 'kelime') kelimeAviBaslat();
    else if (id === 'quiz') quizBaslat();
  }

  function baslat() {
    if (!window.OYUNLAR_VERI) return;
    ilerlemeYukle();
    rozetleriCiz();
    girisSorusuCiz();

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-oyun-sec]');
      if (btn) {
        oyunSec(btn.getAttribute('data-oyun-sec'));
      }
    });

    oyunSec('misra');
  }

  return {
    baslat: baslat,
    oyunSec: oyunSec,
    rozetleriKontrolEt: rozetleriKontrolEt
  };
})();
