/* ==========================================================================
   Öğütlerle Yol Arkadaşım — Yardımcı İşlevler
   Türkçe büyük/küçük harf, şapkalı harf normalizasyonu, güvenli localStorage,
   HTML kaçış, kopyalama/paylaşım ve bildirim toast.
   ========================================================================== */

window.Yardimci = (function () {
  'use strict';

  var STORAGE_PREFIX = 'ogutlerle_ya_v1_';

  function guvenliOku(anahtar, varsayilan) {
    try {
      var ham = window.localStorage.getItem(STORAGE_PREFIX + anahtar);
      if (ham === null || ham === undefined) return varsayilan;
      return JSON.parse(ham);
    } catch (e) {
      return varsayilan;
    }
  }

  function guvenliYaz(anahtar, deger) {
    try {
      window.localStorage.setItem(STORAGE_PREFIX + anahtar, JSON.stringify(deger));
      return true;
    } catch (e) {
      return false;
    }
  }

  function htmlKacis(metin) {
    if (metin === null || metin === undefined) return '';
    return String(metin)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* Türkçe uyumlu arama normalizasyonu:
     - toLocaleLowerCase('tr') ile İ→i, I→ı doğru dönüşür
     - Şapkalı harfler eşleşir: â→a, î→i, û→u (ve aksanlı varyantlar) */
  function trKucult(metin) {
    return String(metin || '').toLocaleLowerCase('tr');
  }

  function sapkaKaldir(metin) {
    return String(metin || '')
      .replace(/[âÂäÄáÁàÀ]/g, 'a')
      .replace(/[îÎïÏíÍìÌ]/g, 'i')
      .replace(/[ûÛüÜúÚùÙ]/g, function (ch) {
        if (ch === 'ü' || ch === 'Ü') return ch; // Türkçe ü korunur
        return 'u';
      })
      .replace(/[êÊéÉèÈ]/g, 'e')
      .replace(/[ôÔóÓòÒ]/g, 'o');
  }

  function aramaNormalize(metin) {
    var s = trKucult(metin);
    s = s
      .replace(/[âäáà]/g, 'a')
      .replace(/[îïíì]/g, 'i')
      .replace(/[ûúù]/g, 'u')
      .replace(/[êéè]/g, 'e')
      .replace(/[ôóò]/g, 'o')
      .replace(/[’'ʻ`´]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return s;
  }

  /* Sohbet niyet ve anahtar kelime eşleştirmesi için Türkçe→ASCII esnek katlama */
  function esnekNormalize(metin) {
    return aramaNormalize(metin)
      .replace(/ğ/g, 'g')
      .replace(/ş/g, 's')
      .replace(/ç/g, 'c')
      .replace(/ö/g, 'o')
      .replace(/ü/g, 'u')
      .replace(/ı/g, 'i');
  }

  /* Orijinal metni DEĞİŞTİRMEDEN arama eşleşmelerini <mark> ile vurgular.
     İndeksler karakter bazlı birebir hizalanarak kesilir. */
  function vurgulaMetin(orijinal, sorgu) {
    var guvenliSorgu = aramaNormalize(sorgu);
    if (!guvenliSorgu || /^\d+$/.test(guvenliSorgu)) {
      return htmlKacis(orijinal);
    }

    var str = String(orijinal || '');
    var normChars = [];
    var origIndices = [];
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (/[’'ʻ`´]/.test(ch)) {
        continue;
      }
      var lower = ch.toLocaleLowerCase('tr');
      // Bazı dillerde/tarayıcılarda tek harf birden fazla karaktere genişleyebilir
      for (var j = 0; j < lower.length; j++) {
        var c = lower[j]
          .replace(/[âäáà]/g, 'a')
          .replace(/[îïíì]/g, 'i')
          .replace(/[ûúù]/g, 'u')
          .replace(/[êéè]/g, 'e')
          .replace(/[ôóò]/g, 'o');
        normChars.push(c);
        origIndices.push(i);
      }
    }
    var normStr = normChars.join('');
    var q = guvenliSorgu;
    var parcalar = [];
    var sonPos = 0;
    var aramaPos = 0;

    while (aramaPos < normStr.length) {
      var bulunan = normStr.indexOf(q, aramaPos);
      if (bulunan === -1) break;
      var origBas = origIndices[bulunan];
      var origSonIdx = origIndices[bulunan + q.length - 1];
      var origSon = origSonIdx + 1;
      // Arada kesme işareti kalmışsa orijinal karakteri bozmadan dahil edilir
      if (origBas >= sonPos) {
        parcalar.push(htmlKacis(str.slice(sonPos, origBas)));
        parcalar.push('<mark class="vurgula">' + htmlKacis(str.slice(origBas, origSon)) + '</mark>');
        sonPos = origSon;
      }
      aramaPos = bulunan + q.length;
    }
    parcalar.push(htmlKacis(str.slice(sonPos)));
    return parcalar.join('');
  }

  /* Kopyalama (Clipboard API yoksa textarea fallback) */
  function panoyaKopyala(metin, basariMesaji) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(metin).then(function () {
        bildirimGoster(basariMesaji || 'Panoya kopyalandı.');
      }).catch(function () {
        fallbackKopyala(metin, basariMesaji);
      });
    } else {
      fallbackKopyala(metin, basariMesaji);
    }
  }

  function fallbackKopyala(metin, basariMesaji) {
    try {
      var ta = document.createElement('textarea');
      ta.value = metin;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      bildirimGoster(ok ? (basariMesaji || 'Panoya kopyalandı.') : 'Kopyalanamadı.');
    } catch (e) {
      bildirimGoster('Kopyalama bu tarayıcıda desteklenmiyor.');
    }
  }

  function paylasVeyaKopyala(baslik, metin) {
    if (navigator.share) {
      navigator.share({ title: baslik, text: metin }).catch(function () {
        // Kullanıcı iptal etmiş olabilir
      });
    } else {
      panoyaKopyala(metin, 'Paylaşım metni panoya kopyalandı.');
    }
  }

  var toastZaman = null;
  function bildirimGoster(mesaj) {
    var el = document.getElementById('bildirimToast');
    if (!el) return;
    el.textContent = mesaj;
    el.classList.add('goster');
    if (toastZaman) window.clearTimeout(toastZaman);
    toastZaman = window.setTimeout(function () {
      el.classList.remove('goster');
    }, 2600);
  }

  function gununIndeksi(toplam) {
    if (!toplam) return 0;
    var simdi = new Date();
    var gunSayisi = Math.floor(
      Date.UTC(simdi.getFullYear(), simdi.getMonth(), simdi.getDate()) / 86400000
    );
    return ((gunSayisi % toplam) + toplam) % toplam;
  }

  function tarihMetni() {
    try {
      return new Date().toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        weekday: 'long'
      });
    } catch (e) {
      return new Date().toISOString().slice(0, 10);
    }
  }

  return {
    guvenliOku: guvenliOku,
    guvenliYaz: guvenliYaz,
    htmlKacis: htmlKacis,
    trKucult: trKucult,
    sapkaKaldir: sapkaKaldir,
    aramaNormalize: aramaNormalize,
    esnekNormalize: esnekNormalize,
    vurgulaMetin: vurgulaMetin,
    panoyaKopyala: panoyaKopyala,
    paylasVeyaKopyala: paylasVeyaKopyala,
    bildirimGoster: bildirimGoster,
    gununIndeksi: gununIndeksi,
    tarihMetni: tarihMetni
  };
})();
