/* ==========================================================================
   Öğütlerle Yol Arkadaşım — Veri Dizini, Kütüphane, Arama, Günün Öğüdü,
   Nâbî'nin Dünyası ve Favoriler
   EN ÖNEMLİ KURAL: Beyit metinleri ve günümüz Türkçesi karşılıkları
   window.HAYRIYYE kaynağından BİREBİR, değiştirilmeden okunur.
   ========================================================================== */

window.Kutuphane = (function () {
  'use strict';

  var Y = window.Yardimci;
  var CILT_RENKLERI = ['lacivert', 'gul', 'altin', 'yesil', 'lacivert', 'gul'];

  var durum = {
    bahisler: [],
    tumBeyitler: [],
    beyitHarita: {},
    favoriler: [],
    seciliBahisIndex: 0, // 0..5, veya 'tumu', veya 'favoriler'
    aramaSorgu: '',
    degerFiltre: '',
    seciliDegerHarita: 'istigna',
    lugatSorgu: '',
    turkceAcikSet: {}
  };

  var lugatHarita = {}; // normalize kelime → madde
  var lugatTokenListe = []; // uzun olandan kısaya sıralı {token, madde}
  var degerAdHarita = {};

  function etiketVeLugatHazirla() {
    degerAdHarita = {};
    if (window.DEGER_ETIKETLERI && Array.isArray(window.DEGER_ETIKETLERI.degerler)) {
      window.DEGER_ETIKETLERI.degerler.forEach(function (d) {
        degerAdHarita[d.id] = d;
      });
    }

    lugatHarita = {};
    lugatTokenListe = [];
    if (Array.isArray(window.LUGAT)) {
      window.LUGAT.forEach(function (m) {
        var ana = Y.trKucult(m.kelime);
        lugatHarita[ana] = m;
        var tokSet = m.eslestir && m.eslestir.length ? m.eslestir : [m.kelime];
        tokSet.forEach(function (t) {
          lugatHarita[Y.trKucult(t)] = m;
          lugatTokenListe.push({ token: t, madde: m });
        });
      });
      // Önce çok kelimeli ve uzun ifadeler eşleşsin
      lugatTokenListe.sort(function (a, b) {
        return b.token.length - a.token.length;
      });
    }
  }

  /* Mısradaki lügat kelimelerini METNİ HİÇ DEĞİŞTİRMEDEN tıklanabilir balona bağlar */
  function misraLugatla(orijinal) {
    var str = String(orijinal || '');
    if (!lugatTokenListe.length) return Y.htmlKacis(str);

    // Özgün harflerle birebir eşleşme (kelime sınırını Unicode/Türkçe güvenli kontrol ederek)
    var isaretli = []; // {bas, son, kelime}
    var lower = str.toLocaleLowerCase('tr');
    function kelimeHarfiMi(ch) {
      return ch && /[a-zçğıöşüâîû'’]/i.test(ch);
    }

    for (var i = 0; i < lugatTokenListe.length; i++) {
      var tok = lugatTokenListe[i].token;
      var tokLow = tok.toLocaleLowerCase('tr');
      var pos = 0;
      while (pos < lower.length) {
        var idx = lower.indexOf(tokLow, pos);
        if (idx === -1) break;
        var onceki = idx > 0 ? lower[idx - 1] : '';
        var sonraki = idx + tokLow.length < lower.length ? lower[idx + tokLow.length] : '';
        var sinirOk = !kelimeHarfiMi(onceki) && !kelimeHarfiMi(sonraki);
        if (sinirOk) {
          var cakisma = false;
          for (var c = 0; c < isaretli.length; c++) {
            if (idx < isaretli[c].son && idx + tokLow.length > isaretli[c].bas) {
              cakisma = true;
              break;
            }
          }
          if (!cakisma) {
            isaretli.push({ bas: idx, son: idx + tokLow.length, kelime: lugatTokenListe[i].madde.kelime });
          }
        }
        pos = idx + tokLow.length;
      }
    }

    if (!isaretli.length) return Y.htmlKacis(str);
    isaretli.sort(function (a, b) { return a.bas - b.bas; });

    var out = [];
    var sonIdx = 0;
    for (var m = 0; m < isaretli.length; m++) {
      var r = isaretli[m];
      out.push(Y.htmlKacis(str.slice(sonIdx, r.bas)));
      out.push(
        '<button type="button" class="lugat-kelime" data-lugat-ac="' + Y.htmlKacis(r.kelime) + '" title="Anlamını gör">' +
          Y.htmlKacis(str.slice(r.bas, r.son)) +
        '</button>'
      );
      sonIdx = r.son;
    }
    out.push(Y.htmlKacis(str.slice(sonIdx)));
    return out.join('');
  }

  function veriyiHazirla() {
    var kaynak = window.HAYRIYYE;
    if (!kaynak || !Array.isArray(kaynak.bahisler)) {
      return;
    }
    durum.bahisler = kaynak.bahisler;
    durum.tumBeyitler = [];
    durum.beyitHarita = {};

    kaynak.bahisler.forEach(function (bahis, bIndex) {
      var list = bahis.beyitler || [];
      list.forEach(function (b) {
        var kayit = {
          no: b.no,
          misra1: b.misra1,
          misra2: b.misra2,
          gunumuz_turkcesi: b.gunumuz_turkcesi,
          bahisIndex: bIndex,
          bahisAd: bahis.ad,
          bahisTurkceAd: bahis.turkce_ad,
          // Arama için önceden normalize edilmiş metin
          aramaMetin: Y.aramaNormalize(
            b.no + ' ' + b.misra1 + ' ' + b.misra2 + ' ' + b.gunumuz_turkcesi + ' ' + bahis.ad + ' ' + bahis.turkce_ad
          )
        };
        durum.tumBeyitler.push(kayit);
        durum.beyitHarita[String(b.no)] = kayit;
      });
    });

    var kayitliFav = Y.guvenliOku('favoriler', []);
    durum.favoriler = Array.isArray(kayitliFav) ? kayitliFav : [];
  }

  function favoriMi(no) {
    return durum.favoriler.indexOf(Number(no)) !== -1;
  }

  function favoriDegistir(no) {
    var n = Number(no);
    var idx = durum.favoriler.indexOf(n);
    if (idx === -1) {
      durum.favoriler.push(n);
      Y.bildirimGoster(n + '. beyit favorilere eklendi.');
    } else {
      durum.favoriler.splice(idx, 1);
      Y.bildirimGoster(n + '. beyit favorilerden çıkarıldı.');
    }
    Y.guvenliYaz('favoriler', durum.favoriler);
    istatistikGuncelle();
    // Tüm aynı numaralı kartların favori butonlarını güncelle
    var butonlar = document.querySelectorAll('[data-favori-no="' + n + '"]');
    var aktif = favoriMi(n);
    for (var i = 0; i < butonlar.length; i++) {
      butonlar[i].classList.toggle('favori-aktif', aktif);
      butonlar[i].setAttribute('aria-pressed', aktif ? 'true' : 'false');
      var sp = butonlar[i].querySelector('.fav-yazi');
      if (sp) sp.textContent = aktif ? 'Favoride' : 'Favorile';
    }
    if (durum.seciliBahisIndex === 'favoriler') {
      kutuphaneListesiniCiz();
    }
  }

  function beyitPaylasMetni(kayit) {
    return (
      'Nâbî — Hayriyye (' + kayit.bahisAd + ')\n' +
      kayit.no + '. Beyit:\n' +
      kayit.misra1 + '\n' +
      kayit.misra2 + '\n\n' +
      'Günümüz Türkçesi:\n' +
      kayit.gunumuz_turkcesi
    );
  }

  function beyitKartiOlustur(kayit, sorgu, varsayilanTurkceAcik, benzersizOnEk) {
    var idPrefix = (benzersizOnEk || 'k') + '_b_' + kayit.no;
    var fav = favoriMi(kayit.no);
    var turkceAcik = Boolean(varsayilanTurkceAcik || durum.turkceAcikSet[idPrefix]);
    var m1Html = sorgu ? Y.vurgulaMetin(kayit.misra1, sorgu) : misraLugatla(kayit.misra1);
    var m2Html = sorgu ? Y.vurgulaMetin(kayit.misra2, sorgu) : misraLugatla(kayit.misra2);
    var gtHtml = sorgu ? Y.vurgulaMetin(kayit.gunumuz_turkcesi, sorgu) : Y.htmlKacis(kayit.gunumuz_turkcesi);

    var degerSeritHtml = '';
    if (window.DEGER_ETIKETLERI && window.DEGER_ETIKETLERI.beyitEtiketleri) {
      var etList = window.DEGER_ETIKETLERI.beyitEtiketleri[kayit.no] || [];
      if (etList.length) {
        degerSeritHtml =
          '<div class="beyit-deger-serit">' +
            etList.map(function (id) {
              var d = degerAdHarita[id];
              return d ? '<span class="mini-deger-etiket">' + Y.htmlKacis(d.ad) + '</span>' : '';
            }).join('') +
          '</div>';
      }
    }

    return (
      '<article class="beyit-kart" data-beyit-no="' + kayit.no + '">' +
        '<div class="beyit-ust">' +
          '<span class="beyit-no-rozet">Beyit ' + Y.htmlKacis(kayit.no) + '</span>' +
          '<span class="beyit-bahis-etiket">' + Y.htmlKacis(kayit.bahisAd) +
            '<br><small>' + Y.htmlKacis(kayit.bahisTurkceAd) + '</small></span>' +
        '</div>' +
        '<div class="beyit-metin" lang="ota">' +
          '<p class="beyit-misra">' + m1Html + '</p>' +
          '<p class="beyit-misra">' + m2Html + '</p>' +
        '</div>' +
        degerSeritHtml +
        '<div class="beyit-turkce" id="gt_' + idPrefix + '"' + (turkceAcik ? '' : ' hidden') + '>' +
          '<span class="beyit-turkce-baslik">Günümüz Türkçesi</span>' +
          '<span>' + gtHtml + '</span>' +
        '</div>' +
        '<div class="beyit-aksiyonlar">' +
          '<button type="button" class="beyit-btn" data-turkce-ac="gt_' + idPrefix + '" data-durum-anahtar="' + idPrefix + '" aria-expanded="' + (turkceAcik ? 'true' : 'false') + '" aria-controls="gt_' + idPrefix + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>' +
            '<span class="gt-yazi">' + (turkceAcik ? 'Türkçesini Gizle' : 'Günümüz Türkçesi') + '</span>' +
          '</button>' +
          '<button type="button" class="beyit-btn' + (fav ? ' favori-aktif' : '') + '" data-favori-no="' + kayit.no + '" aria-pressed="' + (fav ? 'true' : 'false') + '">' +
            '<svg viewBox="0 0 24 24" fill="' + (fav ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6.5 5.5 5.5 0 0 1 21.5 12C19 16.5 12 21 12 21Z"/></svg>' +
            '<span class="fav-yazi">' + (fav ? 'Favoride' : 'Favorile') + '</span>' +
          '</button>' +
          '<button type="button" class="beyit-btn" data-kopyala-no="' + kayit.no + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>' +
            '<span>Kopyala</span>' +
          '</button>' +
          '<button type="button" class="beyit-btn" data-paylas-no="' + kayit.no + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/></svg>' +
            '<span>Paylaş</span>' +
          '</button>' +
        '</div>' +
      '</article>'
    );
  }

  function istatistikGuncelle() {
    var sBeyit = document.getElementById('statBeyit');
    var sBahis = document.getElementById('statBahis');
    var sFav = document.getElementById('statFavori');
    var favChip = document.getElementById('favChipSayi');
    if (sBeyit) sBeyit.textContent = String(durum.tumBeyitler.length);
    if (sBahis) sBahis.textContent = String(durum.bahisler.length);
    if (sFav) sFav.textContent = String(durum.favoriler.length);
    if (favChip) favChip.textContent = String(durum.favoriler.length);
  }

  function raflariCiz() {
    var konteyner = document.getElementById('raflarGrid');
    if (!konteyner) return;
    var html = durum.bahisler.map(function (b, idx) {
      var list = b.beyitler || [];
      var ilk = list.length ? list[0].no : '';
      var son = list.length ? list[list.length - 1].no : '';
      var renk = CILT_RENKLERI[idx % CILT_RENKLERI.length];
      var secili = durum.seciliBahisIndex === idx && !durum.aramaSorgu.trim();
      return (
        '<button type="button" class="cilt-kart' + (secili ? ' secili' : '') + '" data-bahis-sec="' + idx + '" data-renk="' + renk + '" aria-pressed="' + (secili ? 'true' : 'false') + '">' +
          '<div class="cilt-ust">' +
            '<span class="cilt-aralik">Beyit ' + ilk + '–' + son + '</span>' +
            '<span class="cilt-adet">' + list.length + ' beyit</span>' +
          '</div>' +
          '<span class="cilt-ad">' + Y.htmlKacis(b.ad) + '</span>' +
          '<span class="cilt-turkce">' + Y.htmlKacis(b.turkce_ad) + '</span>' +
        '</button>'
      );
    }).join('');
    konteyner.innerHTML = html;
  }

  function filtreliBeyitleriGetir() {
    var hamSorgu = durum.aramaSorgu.trim();
    var normSorgu = Y.aramaNormalize(hamSorgu);
    var kaynakListe = [];

    if (normSorgu || durum.degerFiltre) {
      // Arama veya değer filtresi aktifken tüm 365 beyit içinde çalış
      kaynakListe = durum.tumBeyitler;
    } else if (durum.seciliBahisIndex === 'favoriler') {
      kaynakListe = durum.tumBeyitler.filter(function (k) {
        return favoriMi(k.no);
      });
    } else if (durum.seciliBahisIndex === 'tumu') {
      kaynakListe = durum.tumBeyitler;
    } else {
      var bahis = durum.bahisler[durum.seciliBahisIndex];
      kaynakListe = durum.tumBeyitler.filter(function (k) {
        return bahis && k.bahisIndex === durum.seciliBahisIndex;
      });
    }

    if (durum.degerFiltre && window.DEGER_ETIKETLERI && window.DEGER_ETIKETLERI.beyitEtiketleri) {
      kaynakListe = kaynakListe.filter(function (k) {
        var et = window.DEGER_ETIKETLERI.beyitEtiketleri[k.no] || [];
        return et.indexOf(durum.degerFiltre) !== -1;
      });
    }

    if (!normSorgu) return kaynakListe;

    // Sayısal beyit numarası araması (tam eşleşme öncelikli, yoksa içeren)
    if (/^\d+$/.test(normSorgu)) {
      var tam = kaynakListe.filter(function (k) {
        return String(k.no) === normSorgu;
      });
      if (tam.length) return tam;
      return kaynakListe.filter(function (k) {
        return String(k.no).indexOf(normSorgu) !== -1;
      });
    }

    return kaynakListe.filter(function (k) {
      return k.aramaMetin.indexOf(normSorgu) !== -1;
    });
  }

  function kutuphaneListesiniCiz() {
    var baslikAlani = document.getElementById('aktifCiltBaslik');
    var listeAlani = document.getElementById('beyitListesi');
    var ozetAlani = document.getElementById('aramaOzet');
    if (!listeAlani || !baslikAlani || !ozetAlani) return;

    var hamSorgu = durum.aramaSorgu.trim();
    var sonuclar = filtreliBeyitleriGetir();

    // Filtre çipleri aktif durumu
    var chipTumu = document.getElementById('chipTumu');
    var chipFav = document.getElementById('chipFavoriler');
    if (chipTumu) chipTumu.classList.toggle('aktif', !hamSorgu && durum.seciliBahisIndex === 'tumu');
    if (chipFav) chipFav.classList.toggle('aktif', !hamSorgu && durum.seciliBahisIndex === 'favoriler');

    raflariCiz();

    // Üst aktif raf başlığı & belge dipnotları
    if (hamSorgu || durum.degerFiltre) {
      var dBilgi = durum.degerFiltre ? degerAdHarita[durum.degerFiltre] : null;
      baslikAlani.innerHTML =
        '<span class="bolum-etiket">' + (hamSorgu ? 'Arama Sonuçları' : 'Değer Filtresi') + '</span>' +
        '<h3>' +
          (hamSorgu ? '“' + Y.htmlKacis(hamSorgu) + '”' : Y.htmlKacis(dBilgi ? dBilgi.ad : '')) +
        '</h3>' +
        '<p>' +
          (dBilgi ? Y.htmlKacis(dBilgi.aciklama) : 'Tüm 365 beyit içinde Türkçe karakter ve şapkalı harf duyarsız arama yapıldı.') +
        '</p>';
    } else if (durum.seciliBahisIndex === 'favoriler') {
      baslikAlani.innerHTML =
        '<span class="bolum-etiket">Kişisel Raf</span>' +
        '<h3>Favori Beyitlerim</h3>' +
        '<p>Favorileriniz yalnızca bu cihazda (tarayıcı hafızasında) saklanır.</p>';
    } else if (durum.seciliBahisIndex === 'tumu') {
      baslikAlani.innerHTML =
        '<span class="bolum-etiket">Tüm Koleksiyon</span>' +
        '<h3>Bütün Beyitler (' + durum.tumBeyitler.length + ')</h3>' +
        '<p>13 bahisteki tüm beyitler sıra numarasıyla listelenmektedir.</p>';
    } else {
      var bahis = durum.bahisler[durum.seciliBahisIndex];
      if (bahis) {
        var notHtml = '';
        if (bahis.belge_notlari && bahis.belge_notlari.length) {
          notHtml =
            '<div class="belge-dipnotu"><strong>Kaynak Belge Dipnotları:</strong><br>' +
            bahis.belge_notlari.map(function (n) { return Y.htmlKacis(n); }).join('<br>') +
            '</div>';
        }
        baslikAlani.innerHTML =
          '<span class="bolum-etiket">Seçili Cilt / Bahis</span>' +
          '<h3>' + Y.htmlKacis(bahis.ad) + '</h3>' +
          '<p>' + Y.htmlKacis(bahis.turkce_ad) + '</p>' +
          notHtml;
      }
    }

    ozetAlani.innerHTML =
      '<span><strong>' + sonuclar.length + '</strong> beyit gösteriliyor</span>' +
      (hamSorgu
        ? '<button type="button" class="btn btn-cerceveli btn-kucuk" id="aramaSifirlaBtn">Aramayı Temizle</button>'
        : '');

    var sifirlaBtn = document.getElementById('aramaSifirlaBtn');
    if (sifirlaBtn) {
      sifirlaBtn.addEventListener('click', function () {
        aramaAyarla('');
      });
    }

    if (!sonuclar.length) {
      listeAlani.innerHTML =
        '<div class="bos-durum">' +
          '<p><strong>' +
            (durum.seciliBahisIndex === 'favoriler' && !hamSorgu
              ? 'Henüz favori beytiniz yok.'
              : 'Aramanızla eşleşen beyit bulunamadı.') +
          '</strong></p>' +
          '<p>' +
            (durum.seciliBahisIndex === 'favoriler' && !hamSorgu
              ? 'Beyit kartlarındaki “Favorile” düğmesine dokunarak buraya ekleyebilirsiniz.'
              : 'Farklı bir kelime, şapkasız yazım (örn. istigna, sabr) veya beyit numarası (örn. 480) deneyin.') +
          '</p>' +
        '</div>';
      return;
    }

    listeAlani.innerHTML = sonuclar.map(function (k) {
      return beyitKartiOlustur(k, hamSorgu, false, 'lib');
    }).join('');
  }

  function aramaAyarla(yeniSorgu) {
    durum.aramaSorgu = yeniSorgu;
    var input = document.getElementById('kutuphaneArama');
    var temizleBtn = document.getElementById('aramaTemizleBtn');
    if (input && input.value !== yeniSorgu) input.value = yeniSorgu;
    if (temizleBtn) temizleBtn.hidden = !yeniSorgu;
    kutuphaneListesiniCiz();
  }

  function gununOgudunuCiz() {
    var konteyner = document.getElementById('gununOguduKart');
    var tarihEl = document.getElementById('gununOguduTarih');
    var anaOnizleme = document.getElementById('anaGununOgudu');
    if (!durum.tumBeyitler.length) return;

    var idx = Y.gununIndeksi(durum.tumBeyitler.length);
    var secili = durum.tumBeyitler[idx];

    if (tarihEl) tarihEl.textContent = Y.tarihMetni();
    if (konteyner) {
      konteyner.innerHTML = beyitKartiOlustur(secili, '', true, 'gun');
    }
    if (anaOnizleme) {
      anaOnizleme.innerHTML = beyitKartiOlustur(secili, '', false, 'ana');
    }
  }

  function nabininDunyasiniCiz() {
    var kartAlani = document.getElementById('nabiKartlar');
    var zamanAlani = document.getElementById('nabiZaman');
    var veri = window.NABI_DUNYASI;
    if (!veri) return;

    if (kartAlani) {
      kartAlani.innerHTML = veri.kartlar.map(function (k) {
        return (
          '<article class="yazma-kart bilgi-kart">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
              '<span class="bolum-etiket" style="margin:0;">' + Y.htmlKacis(k.etiket) + '</span>' +
              (k.kontrol ? '<span class="kontrol-rozet" title="Öğretmen / araştırmacı doğrulaması bekliyor">Kontrol edilecek</span>' : '') +
            '</div>' +
            '<h3>' + Y.htmlKacis(k.baslik) + '</h3>' +
            '<p>' + Y.htmlKacis(k.icerik) + '</p>' +
          '</article>'
        );
      }).join('');
    }

    if (zamanAlani) {
      zamanAlani.innerHTML = veri.zamanCizelgesi.map(function (z) {
        return (
          '<div class="zaman-oge">' +
            '<div class="zaman-ust">' +
              '<span class="zaman-yil">' + Y.htmlKacis(z.yil) + '</span>' +
              '<strong>' + Y.htmlKacis(z.baslik) + '</strong>' +
              (z.kontrol ? '<span class="kontrol-rozet">Kontrol edilecek</span>' : '') +
            '</div>' +
            '<p style="margin:4px 0 0;font-size:0.92rem;color:var(--metin-ikincil);">' + Y.htmlKacis(z.aciklama) + '</p>' +
          '</div>'
        );
      }).join('');
    }
  }

  function lugatBalonAc(kelime) {
    var madde = lugatHarita[Y.trKucult(kelime)];
    var ortu = document.getElementById('lugatBalonOrtu');
    var kEl = document.getElementById('lugatBalonKelime');
    var aEl = document.getElementById('lugatBalonAnlam');
    if (!madde || !ortu || !kEl || !aEl) return;
    kEl.textContent = madde.kelime;
    aEl.textContent = madde.anlam;
    ortu.hidden = false;
  }

  function lugatBalonKapat() {
    var ortu = document.getElementById('lugatBalonOrtu');
    if (ortu) ortu.hidden = true;
  }

  function lugatSayfasiniCiz() {
    var listeEl = document.getElementById('lugatListesi');
    var ozetEl = document.getElementById('lugatOzet');
    if (!listeEl || !Array.isArray(window.LUGAT)) return;

    var q = Y.aramaNormalize(durum.lugatSorgu);
    var eslesenler = window.LUGAT.filter(function (m) {
      if (!q) return true;
      return Y.aramaNormalize(m.kelime + ' ' + m.anlam).indexOf(q) !== -1;
    });

    if (ozetEl) {
      ozetEl.textContent = eslesenler.length + ' kelime gösteriliyor';
    }

    if (!eslesenler.length) {
      listeEl.innerHTML = '<div class="bos-durum"><p><strong>Aramanızla eşleşen kelime bulunamadı.</strong></p></div>';
      return;
    }

    listeEl.innerHTML = eslesenler.map(function (m) {
      return (
        '<article class="lugat-kart">' +
          '<div class="lugat-kart-baslik"><h3>' + Y.htmlKacis(m.kelime) + '</h3></div>' +
          '<p>' + Y.htmlKacis(m.anlam) + '</p>' +
          '<button type="button" class="btn btn-cerceveli lugat-beyit-btn" data-lugat-ara="' + Y.htmlKacis(m.kelime) + '">Beyitlerde Gör</button>' +
        '</article>'
      );
    }).join('');
  }

  function degerSeciciDoldur() {
    var sel = document.getElementById('kutuphaneDegerSelect');
    if (!sel || !window.DEGER_ETIKETLERI) return;
    sel.innerHTML =
      '<option value="">Değer filtresi: Tümü</option>' +
      window.DEGER_ETIKETLERI.degerler.map(function (d) {
        return '<option value="' + Y.htmlKacis(d.id) + '">' + Y.htmlKacis(d.ad) + '</option>';
      }).join('');
  }

  function degerHaritasiniCiz() {
    var grid = document.getElementById('degerHaritasiGrid');
    var liste = document.getElementById('degerHaritasiBeyitler');
    var baslik = document.getElementById('degerHaritasiBaslik');
    if (!grid || !liste || !window.DEGER_ETIKETLERI) return;

    var harita = window.DEGER_ETIKETLERI.beyitEtiketleri || {};
    var sayac = {};
    durum.tumBeyitler.forEach(function (b) {
      (harita[b.no] || []).forEach(function (did) {
        sayac[did] = (sayac[did] || 0) + 1;
      });
    });

    grid.innerHTML = window.DEGER_ETIKETLERI.degerler.map(function (d) {
      var secili = durum.seciliDegerHarita === d.id;
      return (
        '<button type="button" class="deger-kart' + (secili ? ' secili' : '') + '" data-deger-harita-sec="' + Y.htmlKacis(d.id) + '" data-renk="' + Y.htmlKacis(d.renk) + '" aria-pressed="' + (secili ? 'true' : 'false') + '">' +
          '<div class="deger-kart-ust">' +
            '<h3>' + Y.htmlKacis(d.ad) + '</h3>' +
            '<span class="cilt-adet">' + (sayac[d.id] || 0) + '</span>' +
          '</div>' +
          '<p>' + Y.htmlKacis(d.aciklama) + '</p>' +
        '</button>'
      );
    }).join('');

    var aktifDeger = degerAdHarita[durum.seciliDegerHarita] || window.DEGER_ETIKETLERI.degerler[0];
    if (!aktifDeger) return;

    var seciliBeyitler = durum.tumBeyitler.filter(function (b) {
      return (harita[b.no] || []).indexOf(aktifDeger.id) !== -1;
    });

    if (baslik) {
      baslik.innerHTML =
        '<span class="bolum-etiket">Seçili Değer (' + seciliBeyitler.length + ' beyit)</span>' +
        '<h3>' + Y.htmlKacis(aktifDeger.ad) + '</h3>' +
        '<p>' + Y.htmlKacis(aktifDeger.aciklama) + '</p>';
    }

    liste.innerHTML = seciliBeyitler.map(function (k) {
      return beyitKartiOlustur(k, '', false, 'dh');
    }).join('');
  }

  function olaylariBagla() {
    // Olay delegasyonu: beyit kartı ve raf etkileşimleri
    document.addEventListener('click', function (e) {
      var lugatBtn = e.target.closest('[data-lugat-ac]');
      if (lugatBtn) {
        lugatBalonAc(lugatBtn.getAttribute('data-lugat-ac'));
        return;
      }

      var lugatAraBtn = e.target.closest('[data-lugat-ara]');
      if (lugatAraBtn) {
        var aranan = lugatAraBtn.getAttribute('data-lugat-ara');
        durum.degerFiltre = '';
        var sel = document.getElementById('kutuphaneDegerSelect');
        if (sel) sel.value = '';
        // Kütüphane sekmesine geç ve ara
        var kBtn = document.querySelector('[data-git="kutuphane"]');
        if (kBtn) kBtn.click();
        aramaAyarla(aranan);
        return;
      }

      var dhBtn = e.target.closest('[data-deger-harita-sec]');
      if (dhBtn) {
        durum.seciliDegerHarita = dhBtn.getAttribute('data-deger-harita-sec');
        degerHaritasiniCiz();
        var dhBaslik = document.getElementById('degerHaritasiBaslik');
        if (dhBaslik && dhBaslik.scrollIntoView) {
          dhBaslik.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      var gtBtn = e.target.closest('[data-turkce-ac]');
      if (gtBtn) {
        var hedefId = gtBtn.getAttribute('data-turkce-ac');
        var anahtar = gtBtn.getAttribute('data-durum-anahtar');
        var hedef = document.getElementById(hedefId);
        if (hedef) {
          var acik = hedef.hidden;
          hedef.hidden = !acik;
          gtBtn.setAttribute('aria-expanded', acik ? 'true' : 'false');
          var sp = gtBtn.querySelector('.gt-yazi');
          if (sp) sp.textContent = acik ? 'Türkçesini Gizle' : 'Günümüz Türkçesi';
          if (anahtar) durum.turkceAcikSet[anahtar] = acik;
        }
        return;
      }

      var favBtn = e.target.closest('[data-favori-no]');
      if (favBtn) {
        favoriDegistir(favBtn.getAttribute('data-favori-no'));
        return;
      }

      var kopBtn = e.target.closest('[data-kopyala-no]');
      if (kopBtn) {
        var no = kopBtn.getAttribute('data-kopyala-no');
        var k = durum.beyitHarita[String(no)];
        if (k) Y.panoyaKopyala(beyitPaylasMetni(k), no + '. beyit panoya kopyalandı.');
        return;
      }

      var payBtn = e.target.closest('[data-paylas-no]');
      if (payBtn) {
        var pno = payBtn.getAttribute('data-paylas-no');
        var pk = durum.beyitHarita[String(pno)];
        if (pk) Y.paylasVeyaKopyala('Hayriyye — ' + pno + '. Beyit', beyitPaylasMetni(pk));
        return;
      }

      var rafBtn = e.target.closest('[data-bahis-sec]');
      if (rafBtn) {
        var idx = Number(rafBtn.getAttribute('data-bahis-sec'));
        durum.seciliBahisIndex = idx;
        durum.aramaSorgu = '';
        var input = document.getElementById('kutuphaneArama');
        var temizleBtn = document.getElementById('aramaTemizleBtn');
        if (input) input.value = '';
        if (temizleBtn) temizleBtn.hidden = true;
        kutuphaneListesiniCiz();
        var baslik = document.getElementById('aktifCiltBaslik');
        if (baslik && baslik.scrollIntoView) {
          baslik.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });

    // Arama kutusu
    var aramaInput = document.getElementById('kutuphaneArama');
    var temizleBtn = document.getElementById('aramaTemizleBtn');
    if (aramaInput) {
      aramaInput.addEventListener('input', function () {
        aramaAyarla(aramaInput.value);
      });
    }
    if (temizleBtn) {
      temizleBtn.addEventListener('click', function () {
        aramaAyarla('');
        if (aramaInput) aramaInput.focus();
      });
    }

    // Değer filtresi select
    var degerSel = document.getElementById('kutuphaneDegerSelect');
    if (degerSel) {
      degerSel.addEventListener('change', function () {
        durum.degerFiltre = degerSel.value;
        kutuphaneListesiniCiz();
      });
    }

    // Lügatçe arama ve balon kapatma
    var lugatArama = document.getElementById('lugatArama');
    if (lugatArama) {
      lugatArama.addEventListener('input', function () {
        durum.lugatSorgu = lugatArama.value;
        lugatSayfasiniCiz();
      });
    }
    var balonKapat = document.getElementById('lugatBalonKapat');
    var balonOrtu = document.getElementById('lugatBalonOrtu');
    if (balonKapat) balonKapat.addEventListener('click', lugatBalonKapat);
    if (balonOrtu) {
      balonOrtu.addEventListener('click', function (e) {
        if (e.target === balonOrtu) lugatBalonKapat();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') lugatBalonKapat();
    });

    // Tümünü Göster / Favoriler çipleri
    var chipTumu = document.getElementById('chipTumu');
    if (chipTumu) {
      chipTumu.addEventListener('click', function () {
        durum.seciliBahisIndex = 'tumu';
        durum.degerFiltre = '';
        if (degerSel) degerSel.value = '';
        aramaAyarla('');
      });
    }
    var chipFav = document.getElementById('chipFavoriler');
    if (chipFav) {
      chipFav.addEventListener('click', function () {
        durum.seciliBahisIndex = 'favoriler';
        durum.degerFiltre = '';
        if (degerSel) degerSel.value = '';
        aramaAyarla('');
      });
    }

    // Tümünün Türkçesini Aç / Kapat
    var tumunuAcBtn = document.getElementById('tumTurkceAcBtn');
    if (tumunuAcBtn) {
      tumunuAcBtn.addEventListener('click', function () {
        var paneller = document.querySelectorAll('#beyitListesi .beyit-turkce');
        var hepsiAcik = true;
        for (var i = 0; i < paneller.length; i++) {
          if (paneller[i].hidden) { hepsiAcik = false; break; }
        }
        var yeniAcik = !hepsiAcik;
        for (var j = 0; j < paneller.length; j++) {
          paneller[j].hidden = !yeniAcik;
          var btn = document.querySelector('[data-turkce-ac="' + paneller[j].id + '"]');
          if (btn) {
            btn.setAttribute('aria-expanded', yeniAcik ? 'true' : 'false');
            var sp = btn.querySelector('.gt-yazi');
            if (sp) sp.textContent = yeniAcik ? 'Türkçesini Gizle' : 'Günümüz Türkçesi';
            var key = btn.getAttribute('data-durum-anahtar');
            if (key) durum.turkceAcikSet[key] = yeniAcik;
          }
        }
        tumunuAcBtn.textContent = yeniAcik ? 'Tüm Türkçeleri Gizle' : 'Tüm Türkçeleri Göster';
      });
    }

    // Rastgele beyit göster (Günün Öğüdü ekranında isteğe bağlı)
    var rastgeleBtn = document.getElementById('rastgeleOgutBtn');
    if (rastgeleBtn) {
      rastgeleBtn.addEventListener('click', function () {
        if (!durum.tumBeyitler.length) return;
        var r = Math.floor(Math.random() * durum.tumBeyitler.length);
        var secili = durum.tumBeyitler[r];
        var konteyner = document.getElementById('gununOguduKart');
        var etiket = document.getElementById('gununOguduTarih');
        if (etiket) etiket.textContent = 'Rastgele Seçilen Beyit';
        if (konteyner) konteyner.innerHTML = beyitKartiOlustur(secili, '', true, 'gun');
      });
    }

    var bugunBtn = document.getElementById('bugununOguduBtn');
    if (bugunBtn) {
      bugunBtn.addEventListener('click', function () {
        gununOgudunuCiz();
      });
    }
  }

  function baslat() {
    veriyiHazirla();
    etiketVeLugatHazirla();
    degerSeciciDoldur();
    istatistikGuncelle();
    gununOgudunuCiz();
    nabininDunyasiniCiz();
    lugatSayfasiniCiz();
    degerHaritasiniCiz();
    kutuphaneListesiniCiz();
    olaylariBagla();
  }

  return {
    baslat: baslat,
    tumBeyitleriGetir: function () { return durum.tumBeyitler; },
    bahisleriGetir: function () { return durum.bahisler; },
    beyitGetir: function (no) { return durum.beyitHarita[String(no)] || null; },
    beyitKartiOlustur: beyitKartiOlustur,
    aramaAyarla: aramaAyarla
  };
})();
