/* ==========================================================================
   Öğütlerle Yol Arkadaşım — "Yol Arkadaşı" Kural Tabanlı Sohbet Robotu
   - Hiçbir veri dış servise gönderilmez ve localStorage'a kaydedilmez.
   - Güvenlik filtresi (kendine zarar, şiddet, istismar, ağır sıkıntı) her
     zaman ilk sırada çalışır ve beyitle geçiştirmez.
   - Eşleşme yoksa uydurmaz; "Bunu kütüphanemde bulamadım" der ve konu önerir.
   ========================================================================== */

window.Sohbet = (function () {
  'use strict';

  var Y = window.Yardimci;
  var soruSirasi = 0;
  var ikilemSirasi = 0;
  var bekleyenZamanlayici = null;

  function mesajKonteyner() {
    return document.getElementById('sohbetMesajlar');
  }

  function asagiKaydir() {
    var k = mesajKonteyner();
    if (k) k.scrollTop = k.scrollHeight;
  }

  function metniSade(s) {
    return Y.esnekNormalize(s)
      .replace(/[.,!?;:"()[\]{}…]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function icindeGecer(metin, kalip) {
    var m = ' ' + metin + ' ';
    var k = metniSade(kalip);
    if (!k) return false;
    return m.indexOf(' ' + k + ' ') !== -1 || m.indexOf(k) !== -1;
  }

  function beyitBlokHtml(kayit) {
    if (!kayit) return '';
    return (
      '<div class="mesaj-beyit">' +
        '<div class="mesaj-beyit-ust">Beyit ' + Y.htmlKacis(kayit.no) + ' · ' + Y.htmlKacis(kayit.bahisAd) + ' (' + Y.htmlKacis(kayit.bahisTurkceAd) + ')</div>' +
        '<p class="mesaj-beyit-misra">' + Y.htmlKacis(kayit.misra1) + '</p>' +
        '<p class="mesaj-beyit-misra">' + Y.htmlKacis(kayit.misra2) + '</p>' +
        '<p class="mesaj-beyit-tr"><strong>Günümüz Türkçesi:</strong> ' + Y.htmlKacis(kayit.gunumuz_turkcesi) + '</p>' +
      '</div>'
    );
  }

  function degerBeyitleriGetir(degerId, tercihEdilenler, adet) {
    var sinir = adet || 2;
    var secilen = [];
    var kullanilan = {};

    (tercihEdilenler || []).forEach(function (no) {
      if (secilen.length >= sinir) return;
      var k = window.Kutuphane.beyitGetir(no);
      if (k && !kullanilan[k.no]) {
        secilen.push(k);
        kullanilan[k.no] = true;
      }
    });

    if (secilen.length < sinir && window.DEGER_ETIKETLERI) {
      var harita = window.DEGER_ETIKETLERI.beyitEtiketleri || {};
      var hepsi = window.Kutuphane.tumBeyitleriGetir();
      for (var i = 0; i < hepsi.length && secilen.length < sinir; i++) {
        var b = hepsi[i];
        var etiketler = harita[b.no] || [];
        if (etiketler.indexOf(degerId) !== -1 && !kullanilan[b.no]) {
          secilen.push(b);
          kullanilan[b.no] = true;
        }
      }
    }
    return secilen;
  }

  /* Güvenlik kontrolü: En yüksek öncelik */
  function guvenlikKontrol(normMetin) {
    var veri = window.SOHBET_VERI;
    if (!veri || !veri.guvenlikKelimeleri) return false;
    var liste = veri.guvenlikKelimeleri;
    for (var i = 0; i < liste.length; i++) {
      var kalip = metniSade(liste[i]);
      if (normMetin.indexOf(kalip) !== -1) return true;
    }
    // Ek birleşik desenler
    if (/(canim|hayatim|kendim).{0,15}(son ver|zarar|oldur|yakmak|kesmek)/.test(normMetin)) return true;
    if (/(evde|okulda|babam|annem|biri).{0,15}(dovuyor|vuruyor|siddet|istismar|taciz)/.test(normMetin)) return true;
    return false;
  }

  function dostHitap() {
    var ad = (window.Profil && window.Profil.adGetir) ? window.Profil.adGetir() : '';
    return ad ? ('Ey aziz dost ' + ad) : 'Ey aziz dost';
  }

  function acilisMetniGetir() {
    var temel = window.SOHBET_VERI.acilisMesaji;
    var ad = (window.Profil && window.Profil.adGetir) ? window.Profil.adGetir() : '';
    if (!ad) return temel;
    return temel.replace('Ey aziz dost,', 'Ey aziz dost ' + ad + ',');
  }

  /* Ana kural tabanlı yanıt motoru (dışarıdan test edilebilir!) */
  function yanitUret(hamGirdi) {
    var veri = window.SOHBET_VERI;
    var temiz = String(hamGirdi || '').trim();
    var norm = metniSade(temiz);
    var hitap = dostHitap();

    if (!temiz) {
      return {
        tur: 'metin',
        html: '<p style="margin:0;">' + Y.htmlKacis(hitap) + ', bir konu, bir kavram ya da bir beyit numarası yazarsan kütüphanemden sana eşlik edeyim.</p>'
      };
    }

    // 1. GÜVENLİK (beyitle geçiştirme!)
    if (guvenlikKontrol(norm)) {
      return {
        tur: 'guvenlik',
        html:
          '<div class="mesaj-guvenlik" role="alert">' +
            '<strong>' + Y.htmlKacis(veri.guvenlikYaniti.baslik) + '</strong>' +
            '<p style="margin:0 0 8px;">' + Y.htmlKacis(veri.guvenlikYaniti.mesaj) + '</p>' +
            '<p style="margin:0;font-weight:700;">Acil yardım: 112</p>' +
          '</div>'
      };
    }

    // 2. Kimsin / Nâbî misin?
    if (/(sen kimsin|kimsin|nabi misin|gercek nabi|yapay zeka|nasil calis|robot musun)/.test(norm)) {
      return {
        tur: 'kimlik',
        html:
          '<p style="margin:0;">Ben Nâbî değilim; <em>Hayriyye</em>\'den seçilmiş beyitlerle yanıt veren kural tabanlı bir dijital rehberim. Yazdığın mesajlar hiçbir yere gönderilmez ve kaydedilmez. Dilersen bana bir konu sorabilir, bir beyit numarası yazabilir ya da mini soru isteyebilirsin.</p>'
      };
    }

    // 3. Selamlaşma
    if (/^(merhaba|selam|selamun aleykum|slm|gunaydin|iyi gunler|iyi aksamlar|hey|hos bulduk|nasilsin)\b/.test(norm) && norm.split(' ').length <= 4) {
      var kucukHitap = 'e' + hitap.slice(1);
      return {
        tur: 'selam',
        html:
          '<p style="margin:0;">Aleykümselam, hoş geldin ' + Y.htmlKacis(kucukHitap) + '! Bugün hangi konuda <em>Hayriyye</em>\'den bir öğüt okumak istersin? İstersen “480. beyti açıkla”, “sabır”, “istiğnâ nedir?” ya da “bana mini soru sor” yazabilirsin.</p>'
      };
    }

    // 4. Teşekkür / Vedalaşma
    if (/(tesekkur|sag ol|sagol|eyvallah|harikasin)/.test(norm) && norm.split(' ').length <= 5) {
      return {
        tur: 'tesekkur',
        html: '<p style="margin:0;">Rica ederim ey aziz dost. Bilgi paylaştıkça çoğalır; ne zaman istersen kütüphane raflarımız açık.</p>'
      };
    }
    if (/(gorusuruz|hosca kal|hoscakal|iyi geceler|bay bay|gule gule)/.test(norm) && norm.split(' ').length <= 4) {
      return {
        tur: 'veda',
        html: '<p style="margin:0;">Güle güle ey aziz dost, sözün güzel ve gönlün âsûde olsun. Tekrar beklerim.</p>'
      };
    }

    // 5. Beyit numarası açıklama ("480. beyti açıkla", "beyit 480", "480")
    var sayiEslesme = norm.match(/\b(\d{1,4})\b/);
    var beyitSormaIpucu = /(beyit|beyti|acikla|anlat|getir|oku|goster|nedir|ne demek)/.test(norm) || /^\d{1,4}$/.test(norm);
    if (sayiEslesme && beyitSormaIpucu) {
      var no = Number(sayiEslesme[1]);
      var beyit = window.Kutuphane.beyitGetir(no);
      if (beyit) {
        var degerAdlari = [];
        if (window.DEGER_ETIKETLERI && window.DEGER_ETIKETLERI.beyitEtiketleri[no]) {
          window.DEGER_ETIKETLERI.beyitEtiketleri[no].forEach(function (did) {
            var d = window.DEGER_ETIKETLERI.degerler.find(function (x) { return x.id === did; });
            if (d) degerAdlari.push(d.ad);
          });
        }
        return {
          tur: 'beyit',
          beyitNo: no,
          html:
            '<p style="margin:0;">Ey aziz dost, işte istediğin <strong>' + no + '. beyit</strong>:</p>' +
            beyitBlokHtml(beyit) +
            '<div class="rehber-notu" style="margin:8px 0 0;">' +
              '<span class="rehber-notu-etiket">Rehber notu</span>' +
              'Bu beyit <strong>' + Y.htmlKacis(beyit.bahisTurkceAd) + '</strong> bölümünde yer alır' +
              (degerAdlari.length ? ' ve <strong>' + Y.htmlKacis(degerAdlari.join(', ')) + '</strong> değerleriyle ilişkilendirilebilir.' : '.') +
            '</div>'
        };
      } else {
        return {
          tur: 'beyit_yok',
          html:
            '<p style="margin:0;">Bunu kütüphanemde bulamadım. <strong>' + no + '. beyit</strong> bu rehberin veri dosyasında yer almıyor.</p>' +
            oneriButonlariHtml(['477. beyti açıkla', '480. beyti açıkla', '626. beyti açıkla', '1032. beyti açıkla'])
        };
      }
    }

    // 6. Mini soru isteği
    if (/(mini soru|soru sor|quiz|test et|bilgi yarismasi|beni dene)/.test(norm)) {
      var q = veri.miniSorular[soruSirasi % veri.miniSorular.length];
      soruSirasi += 1;
      var qId = 'ms_' + Date.now() + '_' + soruSirasi;
      return {
        tur: 'mini_soru',
        html:
          '<p style="margin:0;"><strong>Mini Soru (Rehber notu):</strong> ' + Y.htmlKacis(q.soru) + '</p>' +
          '<div class="mesaj-etkilesim-btnler" data-quiz-id="' + qId + '" data-dogru="' + q.dogru + '" data-aciklama="' + Y.htmlKacis(q.aciklama) + '">' +
            q.secenekler.map(function (sec, idx) {
              return '<button type="button" class="mesaj-secenek-btn" data-quiz-secenek="' + idx + '">' + Y.htmlKacis(sec) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="quiz-sonuc" id="sonuc_' + qId + '" style="margin-top:6px;font-size:0.86rem;"></div>'
      };
    }

    // 7. İkilem başlatma isteği
    if (/(ikilem|senaryo|karar kavsagi|ornek durum|oyun baslat)/.test(norm)) {
      var ik = veri.miniIkilemler[ikilemSirasi % veri.miniIkilemler.length];
      ikilemSirasi += 1;
      var ikId = 'ik_' + Date.now() + '_' + ikilemSirasi;
      return {
        tur: 'ikilem',
        html:
          '<p style="margin:0 0 4px;"><strong>Mini İkilem — ' + Y.htmlKacis(ik.baslik) + '</strong> <small>(Rehber notu)</small></p>' +
          '<p style="margin:0;">' + Y.htmlKacis(ik.durum) + '</p>' +
          '<div class="mesaj-etkilesim-btnler" data-ikilem-id="' + ikId + '" data-ikilem-idx="' + ((ikilemSirasi - 1) % veri.miniIkilemler.length) + '">' +
            ik.secenekler.map(function (s, idx) {
              return '<button type="button" class="mesaj-secenek-btn" data-ikilem-secenek="' + idx + '">' + Y.htmlKacis(s.yazi) + '</button>';
            }).join('') +
          '</div>' +
          '<div id="iksonuc_' + ikId + '" style="margin-top:8px;"></div>'
      };
    }

    // 8. Kavram sorusu (edebî kavramlar + Lügatçe kelimeleri)
    var kavramSorusuMu = /(nedir|ne demek|anlami|anlamini|acikla|tanim)/.test(norm);
    for (var ki = 0; ki < veri.kavramlar.length; ki++) {
      var kv = veri.kavramlar[ki];
      for (var kj = 0; kj < kv.anahtarlar.length; kj++) {
        if (icindeGecer(norm, kv.anahtarlar[kj]) && (kavramSorusuMu || norm.split(' ').length <= 3)) {
          return {
            tur: 'kavram',
            html:
              '<p style="margin:0;"><strong>' + Y.htmlKacis(kv.ad) + ':</strong> ' + Y.htmlKacis(kv.aciklama) + '</p>' +
              '<p style="margin:6px 0 0;font-size:0.8rem;color:var(--metin-soluk);">Rehber notu · İstersen ilgili beyitleri de isteyebilirsin.</p>'
          };
        }
      }
    }

    if (window.LUGAT && (kavramSorusuMu || norm.split(' ').length <= 2)) {
      for (var li = 0; li < window.LUGAT.length; li++) {
        var madde = window.LUGAT[li];
        var kelimeNorm = metniSade(madde.kelime);
        if (kelimeNorm.length >= 3 && icindeGecer(norm, kelimeNorm)) {
          // İlgili bir örnek beyit bul
          var eslesenBeyit = null;
          var tumu = window.Kutuphane.tumBeyitleriGetir();
          for (var bi = 0; bi < tumu.length; bi++) {
            if (metniSade(tumu[bi].misra1 + ' ' + tumu[bi].misra2).indexOf(kelimeNorm) !== -1) {
              eslesenBeyit = tumu[bi];
              break;
            }
          }
          return {
            tur: 'lugat',
            html:
              '<p style="margin:0;"><strong>' + Y.htmlKacis(madde.kelime) + '</strong>: ' + Y.htmlKacis(madde.anlam) + '</p>' +
              (eslesenBeyit ? beyitBlokHtml(eslesenBeyit) : '')
          };
        }
      }
    }

    // 9. Konu / Değer bazlı eşleştirme (puanlayarak en uygun konuyu bul)
    var enIyi = null;
    var enYuksekPuan = 0;
    for (var ci = 0; ci < veri.konuEslesmeleri.length; ci++) {
      var konu = veri.konuEslesmeleri[ci];
      var puan = 0;
      for (var wi = 0; wi < konu.kelimeler.length; wi++) {
        var kw = metniSade(konu.kelimeler[wi]);
        if (kw && norm.indexOf(kw) !== -1) {
          puan += kw.indexOf(' ') !== -1 ? 3 : 2;
        }
      }
      if (puan > enYuksekPuan) {
        enYuksekPuan = puan;
        enIyi = konu;
      }
    }

    if (enIyi && enYuksekPuan > 0) {
      var seciliBeyitler = degerBeyitleriGetir(enIyi.degerId, enIyi.ornekBeyitler, 2);
      return {
        tur: 'deger',
        degerId: enIyi.degerId,
        html:
          '<p style="margin:0;"><strong>' + Y.htmlKacis(enIyi.baslik) + '</strong> — ' + Y.htmlKacis(enIyi.rehberYorum) + '</p>' +
          seciliBeyitler.map(beyitBlokHtml).join('') +
          '<p style="margin:6px 0 0;font-size:0.78rem;color:var(--metin-soluk);">Rehber notu · Ben Nâbî değilim; yukarıdaki beyitler doğrudan <em>Hayriyye</em> kaynağımızdan getirildi.</p>'
      };
    }

    // 10. Eşleşme yoksa UYDURMA
    return {
      tur: 'bulunamadi',
      html:
        '<p style="margin:0;">Bunu kütüphanemde bulamadım ey aziz dost. Ben yalnızca <em>Hayriyye</em>\'deki 365 beyit ve temel edebiyat kavramları hakkında yanıt verebiliyorum. Şu konulardan birini denemek ister misin?</p>' +
        oneriButonlariHtml([
          'Tok gözlülük hakkında öğüt ver',
          'Sabır ile ilgili beyit getir',
          'Gönül kırmakla ilgili beyit getir',
          'Söz taşımanın zararı nedir?',
          'Doğruluk hakkında öğüt ver',
          'Bana mini soru sor'
        ])
    };
  }

  function oneriButonlariHtml(oneriler) {
    return (
      '<div class="mesaj-oneri-serit">' +
        oneriler.map(function (o) {
          return '<button type="button" class="hazir-chip" data-sohbet-sor="' + Y.htmlKacis(o) + '">' + Y.htmlKacis(o) + '</button>';
        }).join('') +
      '</div>'
    );
  }

  function mesajEkle(rol, htmlIcerik) {
    var k = mesajKonteyner();
    if (!k) return null;
    var satir = document.createElement('div');
    satir.className = 'mesaj-satir ' + rol;
    var balon = document.createElement('div');
    balon.className = 'mesaj-balon';
    balon.innerHTML = htmlIcerik;
    satir.appendChild(balon);
    k.appendChild(satir);
    asagiKaydir();
    return satir;
  }

  function gonder(metin) {
    var icerik = String(metin || '').trim();
    if (!icerik) return;

    mesajEkle('kullanici', '<p style="margin:0;">' + Y.htmlKacis(icerik) + '</p>');

    // Güvenlik yanıtı gecikmesiz gösterilir
    var norm = metniSade(icerik);
    if (guvenlikKontrol(norm)) {
      var guv = yanitUret(icerik);
      mesajEkle('bot', guv.html);
      return;
    }

    // "yazıyor…" göstergesi
    var yaziyorEl = mesajEkle(
      'bot',
      '<span class="yaziyor-gosterge" aria-label="Yanıt hazırlanıyor"><span>yazıyor</span><span class="yaziyor-nokta"></span><span class="yaziyor-nokta"></span><span class="yaziyor-nokta"></span></span>'
    );

    if (bekleyenZamanlayici) window.clearTimeout(bekleyenZamanlayici);
    var azalt = document.documentElement.getAttribute('data-motion') === 'reduced';
    bekleyenZamanlayici = window.setTimeout(function () {
      if (yaziyorEl && yaziyorEl.parentNode) {
        yaziyorEl.parentNode.removeChild(yaziyorEl);
      }
      var yanit = yanitUret(icerik);
      mesajEkle('bot', yanit.html);
    }, azalt ? 40 : 420);
  }

  function sohbetiTemizle() {
    if (bekleyenZamanlayici) {
      window.clearTimeout(bekleyenZamanlayici);
      bekleyenZamanlayici = null;
    }
    var girdi = document.getElementById('sohbetGirdi');
    if (girdi) girdi.value = '';
    var k = mesajKonteyner();
    if (!k) return;
    k.innerHTML = '';
    mesajEkle('bot', '<p style="margin:0;">' + Y.htmlKacis(acilisMetniGetir()) + '</p>');
  }

  function profilGuncellendi() {
    var k = mesajKonteyner();
    if (!k) return;
    // Yalnızca açılış mesajı varsa anında kişisel hitapla güncelle
    var satirlar = k.querySelectorAll('.mesaj-satir');
    if (satirlar.length === 1 && satirlar[0].classList.contains('bot')) {
      var balon = satirlar[0].querySelector('.mesaj-balon');
      if (balon) balon.innerHTML = '<p style="margin:0;">' + Y.htmlKacis(acilisMetniGetir()) + '</p>';
    }
  }

  function hazirSorulariCiz() {
    var serit = document.getElementById('hazirSoruSerit');
    if (!serit || !window.SOHBET_VERI) return;
    serit.innerHTML = window.SOHBET_VERI.hazirSorular.map(function (s) {
      return '<button type="button" class="hazir-chip" data-sohbet-sor="' + Y.htmlKacis(s) + '">' + Y.htmlKacis(s) + '</button>';
    }).join('');
  }

  function olaylariBagla() {
    var form = document.getElementById('sohbetForm');
    var girdi = document.getElementById('sohbetGirdi');
    var temizleBtn = document.getElementById('sohbetTemizleBtn');

    if (form && girdi) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var deger = girdi.value;
        girdi.value = '';
        gonder(deger);
      });
    }

    if (temizleBtn) {
      temizleBtn.addEventListener('click', function () {
        sohbetiTemizle();
        Y.bildirimGoster('Sohbet temizlendi.');
      });
    }

    document.addEventListener('click', function (e) {
      var sorBtn = e.target.closest('[data-sohbet-sor]');
      if (sorBtn) {
        gonder(sorBtn.getAttribute('data-sohbet-sor'));
        return;
      }

      // Mini soru seçeneği
      var qBtn = e.target.closest('[data-quiz-secenek]');
      if (qBtn) {
        var grup = qBtn.closest('[data-quiz-id]');
        if (!grup || grup.getAttribute('data-cevaplandi') === '1') return;
        grup.setAttribute('data-cevaplandi', '1');
        var secilen = Number(qBtn.getAttribute('data-quiz-secenek'));
        var dogru = Number(grup.getAttribute('data-dogru'));
        var aciklama = grup.getAttribute('data-aciklama') || '';
        var tumBtn = grup.querySelectorAll('[data-quiz-secenek]');
        for (var i = 0; i < tumBtn.length; i++) {
          tumBtn[i].disabled = true;
          if (i === dogru) tumBtn[i].classList.add('dogru');
          else if (i === secilen) tumBtn[i].classList.add('yanlis');
        }
        var sonucEl = document.getElementById('sonuc_' + grup.getAttribute('data-quiz-id'));
        if (sonucEl) {
          sonucEl.innerHTML = (secilen === dogru
            ? '<strong style="color:var(--yesil-ebru);">Tebrikler, doğru!</strong> '
            : '<strong style="color:var(--gul);">Güzel deneme!</strong> ') + Y.htmlKacis(aciklama);
        }
        asagiKaydir();
        return;
      }

      // Mini ikilem seçeneği
      var ikBtn = e.target.closest('[data-ikilem-secenek]');
      if (ikBtn) {
        var ikGrup = ikBtn.closest('[data-ikilem-id]');
        if (!ikGrup) return;
        var ikIdx = Number(ikGrup.getAttribute('data-ikilem-idx'));
        var sIdx = Number(ikBtn.getAttribute('data-ikilem-secenek'));
        var ikilem = window.SOHBET_VERI.miniIkilemler[ikIdx];
        if (!ikilem || !ikilem.secenekler[sIdx]) return;
        var sec = ikilem.secenekler[sIdx];
        var beyit = window.Kutuphane.beyitGetir(sec.beyitNo);
        var hedef = document.getElementById('iksonuc_' + ikGrup.getAttribute('data-ikilem-id'));
        if (hedef) {
          hedef.innerHTML =
            '<div class="rehber-notu" style="margin:4px 0 0;">' +
              '<span class="rehber-notu-etiket">Rehber notu · Olası sonuç</span>' +
              Y.htmlKacis(sec.sonuc) +
              '<br><strong>Düşünme sorusu:</strong> ' + Y.htmlKacis(sec.soru) +
            '</div>' +
            beyitBlokHtml(beyit);
        }
        asagiKaydir();
      }
    });
  }

  function baslat() {
    if (!window.SOHBET_VERI) return;
    hazirSorulariCiz();
    sohbetiTemizle();
    olaylariBagla();
  }

  return {
    baslat: baslat,
    yanitUret: yanitUret,
    gonder: gonder,
    temizle: sohbetiTemizle,
    profilGuncellendi: profilGuncellendi
  };
})();
