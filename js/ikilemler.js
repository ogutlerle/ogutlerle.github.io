/* ==========================================================================
   Öğütlerle Yol Arkadaşım — Karar Kavşağı (İkilem Oyunu)
   İlerleme yalnızca localStorage'da (hata korumalı) tutulur.
   ========================================================================== */

window.IkilemOyunu = (function () {
  'use strict';

  var Y = window.Yardimci;
  var durum = {
    aktifIndex: 0,
    tamamlananlar: [] // ikilem id listesi
  };

  function kaydet() {
    Y.guvenliYaz('ikilem_tamamlanan', durum.tamamlananlar);
  }

  function yukle() {
    var kayitli = Y.guvenliOku('ikilem_tamamlanan', []);
    durum.tamamlananlar = Array.isArray(kayitli) ? kayitli : [];
  }

  function tamamlanmaSayisi() {
    return durum.tamamlananlar.length;
  }

  function ilerlemeCiz() {
    var bilgiEl = document.getElementById('ikilemIlerleme');
    var barEl = document.getElementById('ikilemIlerlemeBar');
    var listeEl = document.getElementById('ikilemSecici');
    var senaryolar = window.IKILEMLER || [];

    if (bilgiEl) {
      bilgiEl.textContent = durum.tamamlananlar.length + ' / ' + senaryolar.length + ' senaryo incelendi';
    }
    if (barEl && senaryolar.length) {
      barEl.style.width = Math.round((durum.tamamlananlar.length / senaryolar.length) * 100) + '%';
    }
    if (listeEl) {
      listeEl.innerHTML = senaryolar.map(function (s, idx) {
        var bitti = durum.tamamlananlar.indexOf(s.id) !== -1;
        var aktif = idx === durum.aktifIndex;
        return (
          '<button type="button" class="ikilem-no-btn' + (aktif ? ' aktif' : '') + (bitti ? ' bitti' : '') + '" data-ikilem-git="' + idx + '" aria-label="' + (idx + 1) + '. senaryo: ' + Y.htmlKacis(s.baslik) + '">' +
            (idx + 1) + (bitti ? ' ✓' : '') +
          '</button>'
        );
      }).join('');
    }
  }

  function senaryoCiz() {
    var alan = document.getElementById('ikilemSahne');
    var senaryolar = window.IKILEMLER || [];
    if (!alan || !senaryolar.length) return;

    var s = senaryolar[durum.aktifIndex] || senaryolar[0];
    ilerlemeCiz();

    alan.innerHTML =
      '<article class="yazma-kart ikilem-kart">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
          '<span class="bolum-etiket" style="margin:0;">Senaryo ' + (durum.aktifIndex + 1) + ' / ' + senaryolar.length + ' · ' + Y.htmlKacis(s.kategori) + '</span>' +
          '<span class="rehber-notu-etiket" style="margin:0;">Rehber notu</span>' +
        '</div>' +
        '<h3 class="ikilem-baslik">' + Y.htmlKacis(s.baslik) + '</h3>' +
        '<p class="ikilem-durum">' + Y.htmlKacis(s.durum) + '</p>' +
        '<p style="margin:0 0 8px;font-size:0.84rem;color:var(--metin-soluk);">Tek bir doğru yanıt yoktur; bir seçeneğe dokunarak olası sonuçları ve ilgili beyti inceleyebilirsin.</p>' +
        '<div class="ikilem-secenekler">' +
          s.secenekler.map(function (sec, idx) {
            return (
              '<button type="button" class="ikilem-secenek-btn" data-ikilem-karar="' + idx + '">' +
                '<span class="sec-harf">' + String.fromCharCode(65 + idx) + '</span>' +
                '<span>' + Y.htmlKacis(sec.yazi) + '</span>' +
              '</button>'
            );
          }).join('') +
        '</div>' +
        '<div id="ikilemSonucAlani" class="ikilem-sonuc-alani" hidden></div>' +
        '<div class="ikilem-alt-nav">' +
          '<button type="button" class="btn btn-cerceveli btn-kucuk" id="ikilemOncekiBtn"' + (durum.aktifIndex === 0 ? ' disabled' : '') + '>← Önceki</button>' +
          '<button type="button" class="btn btn-lacivert btn-kucuk" id="ikilemSonrakiBtn">' +
            (durum.aktifIndex === senaryolar.length - 1 ? 'Başa Dön ↺' : 'Sonraki Senaryo →') +
          '</button>' +
        '</div>' +
      '</article>';

    var onceki = document.getElementById('ikilemOncekiBtn');
    var sonraki = document.getElementById('ikilemSonrakiBtn');
    if (onceki) {
      onceki.addEventListener('click', function () {
        if (durum.aktifIndex > 0) {
          durum.aktifIndex -= 1;
          senaryoCiz();
        }
      });
    }
    if (sonraki) {
      sonraki.addEventListener('click', function () {
        durum.aktifIndex = (durum.aktifIndex + 1) % senaryolar.length;
        senaryoCiz();
      });
    }
  }

  function kararGoster(secIdx) {
    var senaryolar = window.IKILEMLER || [];
    var s = senaryolar[durum.aktifIndex];
    if (!s || !s.secenekler[secIdx]) return;
    var sec = s.secenekler[secIdx];

    // Seçilen butonu vurgula
    var btnler = document.querySelectorAll('#ikilemSahne [data-ikilem-karar]');
    for (var i = 0; i < btnler.length; i++) {
      btnler[i].classList.toggle('secili', i === secIdx);
    }

    var beyit = window.Kutuphane.beyitGetir(sec.beyitNo);
    var beyitHtml = beyit
      ? window.Kutuphane.beyitKartiOlustur(beyit, '', true, 'ik_' + s.id + '_' + secIdx)
      : '';

    var sonucEl = document.getElementById('ikilemSonucAlani');
    if (sonucEl) {
      sonucEl.hidden = false;
      sonucEl.innerHTML =
        '<div class="rehber-notu">' +
          '<span class="rehber-notu-etiket">Rehber notu · Olası Sonuçlar</span>' +
          '<p style="margin:4px 0 8px;">' + Y.htmlKacis(sec.sonuc) + '</p>' +
          '<p style="margin:0;"><strong>Düşünme Sorusu:</strong> ' + Y.htmlKacis(sec.soru) + '</p>' +
        '</div>' +
        '<p style="margin:10px 0 6px;font-size:0.84rem;font-weight:700;color:var(--lacivert);">İlgili Hayriyye Beyti:</p>' +
        beyitHtml;
      if (sonucEl.scrollIntoView) {
        sonucEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    if (durum.tamamlananlar.indexOf(s.id) === -1) {
      durum.tamamlananlar.push(s.id);
      kaydet();
      ilerlemeCiz();
      if (window.Oyunlar && window.Oyunlar.rozetleriKontrolEt) {
        window.Oyunlar.rozetleriKontrolEt();
      }
    }
  }

  function olaylariBagla() {
    document.addEventListener('click', function (e) {
      var gitBtn = e.target.closest('[data-ikilem-git]');
      if (gitBtn) {
        durum.aktifIndex = Number(gitBtn.getAttribute('data-ikilem-git'));
        senaryoCiz();
        return;
      }

      var kararBtn = e.target.closest('[data-ikilem-karar]');
      if (kararBtn) {
        kararGoster(Number(kararBtn.getAttribute('data-ikilem-karar')));
      }
    });

    var sifirlaBtn = document.getElementById('ikilemSifirlaBtn');
    if (sifirlaBtn) {
      sifirlaBtn.addEventListener('click', function () {
        durum.tamamlananlar = [];
        durum.aktifIndex = 0;
        kaydet();
        senaryoCiz();
        Y.bildirimGoster('İkilem ilerlemesi sıfırlandı.');
      });
    }
  }

  function baslat() {
    if (!window.IKILEMLER) return;
    yukle();
    senaryoCiz();
    olaylariBagla();
  }

  return {
    baslat: baslat,
    tamamlanmaSayisi: tamamlanmaSayisi
  };
})();
