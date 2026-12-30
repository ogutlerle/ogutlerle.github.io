/* ==========================================================================
   Öğütlerle Yol Arkadaşım — 25 Seçkin Beyit Bölümü ve Özel Oyunları
   1. 25 Beyit ve Açıklamaları (tema filtreli, aramalı, kopyalanabilir)
   2. 25 Beyit Oyunları:
      - Mısra Tamamla (8 tur)
      - Beyit–Anlam Eşleştirme (8 tur)
      - İçerik & Mesaj Testi (10 soru)
   ========================================================================== */

window.Secki25 = (function () {
  'use strict';

  var Y = window.Yardimci;
  var TUR_SAYISI = 8;

  var durum = {
    altSekme: 'liste', // 'liste' | 'oyun'
    temaFiltre: 'Tümü',
    arama: '',
    aktifOyun: 'misra' // 'misra' | 'anlam' | 'icerik'
  };

  var oyunDurum = {
    sorular: [],
    idx: 0,
    puan: 0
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

  function temalariGetir() {
    var liste = (window.SECKI_25 && window.SECKI_25.beyitler) || [];
    var set = ['Tümü'];
    liste.forEach(function (b) {
      if (set.indexOf(b.tema) === -1) set.push(b.tema);
    });
    return set;
  }

  function temaFiltreleriniCiz() {
    var alan = document.getElementById('secki25TemaSerit');
    if (!alan) return;
    alan.innerHTML = temalariGetir().map(function (t) {
      var aktif = durum.temaFiltre === t;
      return '<button type="button" class="chip-btn' + (aktif ? ' aktif' : '') + '" data-secki25-tema="' + Y.htmlKacis(t) + '">' + Y.htmlKacis(t) + '</button>';
    }).join('');
  }

  function listeyiCiz() {
    var alan = document.getElementById('secki25Liste');
    var ozet = document.getElementById('secki25Ozet');
    if (!alan || !window.SECKI_25) return;

    var q = Y.aramaNormalize(durum.arama);
    var sonuclar = window.SECKI_25.beyitler.filter(function (b) {
      if (durum.temaFiltre !== 'Tümü' && b.tema !== durum.temaFiltre) return false;
      if (!q) return true;
      var tam = Y.aramaNormalize(b.sira + ' ' + b.no + ' ' + b.misra1 + ' ' + b.misra2 + ' ' + b.gunumuz_turkcesi + ' ' + b.rehberNotu + ' ' + b.tema);
      return tam.indexOf(q) !== -1;
    });

    if (ozet) {
      ozet.innerHTML = '<span><strong>' + sonuclar.length + '</strong> / 25 seçkin beyit gösteriliyor</span>';
    }

    if (!sonuclar.length) {
      alan.innerHTML = '<div class="bos-durum"><p><strong>Aramanızla eşleşen seçkin beyit bulunamadı.</strong></p></div>';
      return;
    }

    alan.innerHTML = sonuclar.map(function (b) {
      return (
        '<article class="beyit-kart" data-secki-sira="' + b.sira + '">' +
          '<div class="beyit-ust">' +
            '<span class="beyit-no-rozet">Seçki ' + b.sira + ' · Beyit ' + b.no + '</span>' +
            '<span class="beyit-bahis-etiket">' + Y.htmlKacis(b.bahisAd) + '<br><small>' + Y.htmlKacis(b.tema) + '</small></span>' +
          '</div>' +
          '<div class="beyit-metin" lang="ota">' +
            '<p class="beyit-misra">' + Y.htmlKacis(b.misra1) + '</p>' +
            '<p class="beyit-misra">' + Y.htmlKacis(b.misra2) + '</p>' +
          '</div>' +
          '<div class="beyit-turkce">' +
            '<span class="beyit-turkce-baslik">Günümüz Türkçesi</span>' +
            '<span>' + Y.htmlKacis(b.gunumuz_turkcesi) + '</span>' +
          '</div>' +
          '<div class="rehber-notu" style="margin:0;">' +
            '<span class="rehber-notu-etiket">Rehber notu</span>' +
            Y.htmlKacis(b.rehberNotu) +
          '</div>' +
          '<div class="beyit-aksiyonlar">' +
            '<button type="button" class="beyit-btn" data-secki25-kopyala="' + b.sira + '">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>' +
              '<span>Kopyala</span>' +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  /* ==================== 25 BEYİT ÖZEL OYUNLARI ==================== */
  function oyunBaslat(tip) {
    durum.aktifOyun = tip;
    var btns = document.querySelectorAll('[data-secki25-oyun]');
    for (var i = 0; i < btns.length; i++) {
      var aktif = btns[i].getAttribute('data-secki25-oyun') === tip;
      btns[i].classList.toggle('aktif', aktif);
      btns[i].setAttribute('aria-pressed', aktif ? 'true' : 'false');
    }

    var havuz = (window.SECKI_25 && window.SECKI_25.beyitler) || [];
    oyunDurum.idx = 0;
    oyunDurum.puan = 0;

    if (tip === 'misra') {
      var secilen = karistir(havuz).slice(0, TUR_SAYISI);
      oyunDurum.sorular = secilen.map(function (dogru) {
        var diger = karistir(havuz.filter(function (x) { return x.sira !== dogru.sira; })).slice(0, 2);
        return {
          tip: 'misra',
          beyit: dogru,
          secenekler: karistir([
            { metin: dogru.misra2, dogruMu: true },
            { metin: diger[0].misra2, dogruMu: false },
            { metin: diger[1].misra2, dogruMu: false }
          ])
        };
      });
    } else if (tip === 'anlam') {
      var secilenA = karistir(havuz).slice(0, TUR_SAYISI);
      oyunDurum.sorular = secilenA.map(function (dogru) {
        var diger = karistir(havuz.filter(function (x) { return x.sira !== dogru.sira; })).slice(0, 2);
        return {
          tip: 'anlam',
          beyit: dogru,
          secenekler: karistir([
            { metin: dogru.gunumuz_turkcesi, dogruMu: true },
            { metin: diger[0].gunumuz_turkcesi, dogruMu: false },
            { metin: diger[1].gunumuz_turkcesi, dogruMu: false }
          ])
        };
      });
    } else {
      var icerik = (window.SECKI_25 && window.SECKI_25.icerikSorulari) || [];
      oyunDurum.sorular = icerik.map(function (q) {
        return {
          tip: 'icerik',
          soru: q.soru,
          aciklama: q.aciklama,
          secenekler: q.secenekler.map(function (s, idx) {
            return { metin: s, dogruMu: idx === q.dogru };
          })
        };
      });
    }

    oyunCiz();
  }

  function oyunCiz() {
    var alan = document.getElementById('secki25OyunAlani');
    if (!alan) return;
    var toplam = oyunDurum.sorular.length;

    if (oyunDurum.idx >= toplam) {
      var adNot = (window.Profil && window.Profil.adGetir && window.Profil.adGetir()) ? (', ' + Y.htmlKacis(window.Profil.adGetir())) : '';
      var basliklar = {
        misra: 'Mısra Tamamla (25 Beyit)',
        anlam: 'Beyit–Anlam Eşleştirme (25 Beyit)',
        icerik: 'İçerik & Mesaj Testi (25 Beyit)'
      };
      alan.innerHTML =
        '<div class="yazma-kart oyun-bitis">' +
          '<span class="bolum-etiket">Tamamlandı</span>' +
          '<h3>' + basliklar[durum.aktifOyun] + ': ' + oyunDurum.puan + ' / ' + toplam + '</h3>' +
          '<p>Harika bir çalışma' + adNot + '! Bu 25 seçkin beyti pekiştirmek için yeniden oynayabilir veya diğer oyuna geçebilirsin.</p>' +
          '<button type="button" class="btn btn-lacivert" id="secki25TekrarBtn">Yeniden Oyna</button>' +
        '</div>';
      document.getElementById('secki25TekrarBtn').addEventListener('click', function () {
        oyunBaslat(durum.aktifOyun);
      });
      return;
    }

    var s = oyunDurum.sorular[oyunDurum.idx];
    var soruGovde = '';
    var duzSecenek = s.tip !== 'misra';

    if (s.tip === 'misra') {
      soruGovde =
        '<p class="oyun-yonerge">Aşağıdaki ilk mısrayı tamamlayan ikinci mısrayı seçin <small>(Seçki ' + s.beyit.sira + ' · Beyit ' + s.beyit.no + ')</small>:</p>' +
        '<div class="oyun-soru-beyit">' + Y.htmlKacis(s.beyit.misra1) + '</div>';
    } else if (s.tip === 'anlam') {
      soruGovde =
        '<p class="oyun-yonerge">Bu seçkin beytin günümüz Türkçesi karşılığı hangisidir? <small>(Seçki ' + s.beyit.sira + ' · Beyit ' + s.beyit.no + ')</small></p>' +
        '<div class="oyun-soru-beyit">' + Y.htmlKacis(s.beyit.misra1) + '<br>' + Y.htmlKacis(s.beyit.misra2) + '</div>';
    } else {
      soruGovde =
        '<p class="oyun-yonerge" style="font-size:1.02rem;color:var(--lacivert);font-weight:700;">' + Y.htmlKacis(s.soru) + ' <small style="font-weight:400;color:var(--metin-soluk);">(Rehber notu)</small></p>';
    }

    alan.innerHTML =
      '<div class="yazma-kart">' +
        '<div class="oyun-ust-bilgi">' +
          '<span class="bolum-etiket" style="margin:0;">Soru ' + (oyunDurum.idx + 1) + ' / ' + toplam + '</span>' +
          '<strong>Puan: ' + oyunDurum.puan + '</strong>' +
        '</div>' +
        soruGovde +
        '<div class="oyun-secenekler" id="secki25Secenekler">' +
          s.secenekler.map(function (sec, i) {
            return '<button type="button" class="oyun-sec-btn' + (duzSecenek ? ' oyun-sec-duz' : '') + '" data-secki25-cevap="' + i + '">' + Y.htmlKacis(sec.metin) + '</button>';
          }).join('') +
        '</div>' +
        '<div id="secki25GeriBildirim" class="oyun-geri-bildirim" hidden></div>' +
      '</div>';

    var btns = alan.querySelectorAll('[data-secki25-cevap]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        cevapla(Number(this.getAttribute('data-secki25-cevap')));
      });
    }
  }

  function cevapla(secIdx) {
    var s = oyunDurum.sorular[oyunDurum.idx];
    var btns = document.querySelectorAll('#secki25Secenekler [data-secki25-cevap]');
    var dogruIdx = -1;
    for (var i = 0; i < s.secenekler.length; i++) {
      if (s.secenekler[i].dogruMu) dogruIdx = i;
      btns[i].disabled = true;
    }

    var bildi = secIdx === dogruIdx;
    if (bildi) oyunDurum.puan += 1;
    btns[dogruIdx].classList.add('dogru');
    if (!bildi) btns[secIdx].classList.add('yanlis');

    var detay = s.tip === 'icerik'
      ? s.aciklama
      : ('Seçki ' + s.beyit.sira + ' (Beyit ' + s.beyit.no + ' · ' + s.beyit.bahisAd + ') — ' + s.beyit.gunumuz_turkcesi);

    var fb = document.getElementById('secki25GeriBildirim');
    fb.hidden = false;
    fb.innerHTML =
      '<p style="margin:0 0 6px;"><strong>' + (bildi ? 'Doğru!' : 'Güzel deneme!') + '</strong> ' + Y.htmlKacis(detay) + '</p>' +
      '<button type="button" class="btn btn-lacivert btn-kucuk" id="secki25DevamBtn">' +
        (oyunDurum.idx + 1 === oyunDurum.sorular.length ? 'Sonucu Gör' : 'Sonraki →') +
      '</button>';

    document.getElementById('secki25DevamBtn').addEventListener('click', function () {
      oyunDurum.idx += 1;
      oyunCiz();
    });
  }

  function altSekmeDegistir(sekme) {
    durum.altSekme = sekme;
    var listePanel = document.getElementById('secki25ListePanel');
    var oyunPanel = document.getElementById('secki25OyunPanel');
    if (listePanel) listePanel.hidden = sekme !== 'liste';
    if (oyunPanel) oyunPanel.hidden = sekme !== 'oyun';

    var btns = document.querySelectorAll('[data-secki25-sekme]');
    for (var i = 0; i < btns.length; i++) {
      var aktif = btns[i].getAttribute('data-secki25-sekme') === sekme;
      btns[i].classList.toggle('aktif', aktif);
      btns[i].setAttribute('aria-pressed', aktif ? 'true' : 'false');
    }

    if (sekme === 'oyun' && !oyunDurum.sorular.length) {
      oyunBaslat('misra');
    }
  }

  function olaylariBagla() {
    var aramaInput = document.getElementById('secki25Arama');
    if (aramaInput) {
      aramaInput.addEventListener('input', function () {
        durum.arama = aramaInput.value;
        listeyiCiz();
      });
    }

    document.addEventListener('click', function (e) {
      var sekmeBtn = e.target.closest('[data-secki25-sekme]');
      if (sekmeBtn) {
        altSekmeDegistir(sekmeBtn.getAttribute('data-secki25-sekme'));
        return;
      }

      var temaBtn = e.target.closest('[data-secki25-tema]');
      if (temaBtn) {
        durum.temaFiltre = temaBtn.getAttribute('data-secki25-tema');
        temaFiltreleriniCiz();
        listeyiCiz();
        return;
      }

      var oyunBtn = e.target.closest('[data-secki25-oyun]');
      if (oyunBtn) {
        oyunBaslat(oyunBtn.getAttribute('data-secki25-oyun'));
        return;
      }

      var kopBtn = e.target.closest('[data-secki25-kopyala]');
      if (kopBtn && window.SECKI_25) {
        var sira = Number(kopBtn.getAttribute('data-secki25-kopyala'));
        var b = window.SECKI_25.beyitler.find(function (x) { return x.sira === sira; });
        if (b) {
          var metin =
            'Nâbî — Hayriyye (Seçki ' + b.sira + ' · Beyit ' + b.no + ' · ' + b.bahisAd + ')\n' +
            b.misra1 + '\n' + b.misra2 + '\n\nGünümüz Türkçesi:\n' + b.gunumuz_turkcesi;
          Y.panoyaKopyala(metin, sira + '. seçkin beyit panoya kopyalandı.');
        }
      }
    });
  }

  function baslat() {
    if (!window.SECKI_25) return;
    temaFiltreleriniCiz();
    listeyiCiz();
    olaylariBagla();
    oyunBaslat('misra');
    altSekmeDegistir('liste');
  }

  return {
    baslat: baslat,
    oyunBaslat: oyunBaslat,
    altSekmeDegistir: altSekmeDegistir
  };
})();
