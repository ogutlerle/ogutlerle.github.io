/* ==========================================================================
   Öğütlerle Yol Arkadaşım — Uygulama Kabuğu, Navigasyon ve Erişilebilirlik
   ========================================================================== */

(function () {
  'use strict';

  var Y = window.Yardimci;
  var YAZI_KADEMELERI = ['sm', 'md', 'lg', 'xl'];
  var GECERLI_BOLUMLER = [
    'giris', 'kutuphane', 'secki25', 'nabi', 'gunun-ogudu',
    'lugatce', 'degerler', 'sohbet', 'ikilem', 'oyunlar', 'hakkinda'
  ];

  function temaUygula(tema) {
    document.documentElement.setAttribute('data-theme', tema);
    var btn = document.getElementById('temaBtn');
    if (btn) {
      var koyu = tema === 'dark';
      btn.setAttribute('aria-pressed', koyu ? 'true' : 'false');
      btn.setAttribute('title', koyu ? 'Gündüz moduna geç' : 'Gece moduna geç');
      btn.setAttribute('aria-label', koyu ? 'Gündüz moduna geç' : 'Gece moduna geç');
      var ikon = document.getElementById('temaIkon');
      if (ikon) {
        ikon.innerHTML = koyu
          ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>'
          : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>';
      }
    }
    Y.guvenliYaz('tema', tema);
  }

  function yaziBoyutUygula(kademe) {
    if (YAZI_KADEMELERI.indexOf(kademe) === -1) kademe = 'md';
    document.documentElement.setAttribute('data-font-scale', kademe);
    Y.guvenliYaz('yazi_boyut', kademe);
  }

  function hareketUygula(azaltilmis) {
    document.documentElement.setAttribute('data-motion', azaltilmis ? 'reduced' : 'normal');
    var btn = document.getElementById('hareketBtn');
    if (btn) {
      btn.setAttribute('aria-pressed', azaltilmis ? 'true' : 'false');
      btn.setAttribute('title', azaltilmis ? 'Hareketi aç' : 'Hareketi azalt');
      btn.setAttribute('aria-label', azaltilmis ? 'Hareketi aç' : 'Hareketi azalt');
    }
    Y.guvenliYaz('hareket_azalt', azaltilmis);
  }

  function bolumGoster(id) {
    if (GECERLI_BOLUMLER.indexOf(id) === -1) id = 'giris';

    var bolumler = document.querySelectorAll('.bolum');
    for (var i = 0; i < bolumler.length; i++) {
      var aktif = bolumler[i].id === 'bolum-' + id;
      bolumler[i].classList.toggle('aktif', aktif);
    }

    var navBtnler = document.querySelectorAll('[data-git]');
    for (var j = 0; j < navBtnler.length; j++) {
      var hedef = navBtnler[j].getAttribute('data-git');
      if (navBtnler[j].classList.contains('alt-btn') || navBtnler[j].classList.contains('masaustu-nav-btn') || navBtnler[j].classList.contains('daha-ogesi')) {
        navBtnler[j].classList.toggle('aktif', hedef === id);
        if (hedef === id) {
          navBtnler[j].setAttribute('aria-current', 'page');
        } else {
          navBtnler[j].removeAttribute('aria-current');
        }
      }
    }

    // "Daha" menüsündeki aktifliği mobil alt düğmesine yansıt
    var altDahaBtn = document.getElementById('altDahaBtn');
    if (altDahaBtn) {
      var dahaIcerigi = ['secki25', 'nabi', 'gunun-ogudu', 'lugatce', 'degerler', 'ikilem', 'oyunlar', 'hakkinda'];
      altDahaBtn.classList.toggle('aktif', dahaIcerigi.indexOf(id) !== -1);
    }

    dahaPanelKapat();
    try {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } catch (e) {
      window.scrollTo(0, 0);
    }
  }

  function dahaPanelAc() {
    var ortu = document.getElementById('dahaPanelOrtu');
    if (ortu) ortu.hidden = false;
  }

  function dahaPanelKapat() {
    var ortu = document.getElementById('dahaPanelOrtu');
    if (ortu) ortu.hidden = true;
  }

  var AVATARLAR = [
    {
      id: 'kalem',
      ad: 'Kalem',
      svg: '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="16" fill="#162447"/><path d="M11 25l3-1 10-10-2-2-10 10-1 3z" fill="#e5be5e" stroke="#fff3cf" stroke-width="1.2"/><path d="M11 25h14" stroke="#c99d33" stroke-width="1.4" stroke-linecap="round"/></svg>'
    },
    {
      id: 'lale',
      ad: 'Lale',
      svg: '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="16" fill="#8c3d4f"/><path d="M18 9c3 3 5 6 5 10a5 5 0 0 1-10 0c0-4 2-7 5-10z" fill="#f5efe1" stroke="#e5be5e" stroke-width="1.2"/><path d="M18 19v9M14 25c2 0 4-1 4-3M22 25c-2 0-4-1-4-3" stroke="#e5be5e" stroke-width="1.4" stroke-linecap="round"/></svg>'
    },
    {
      id: 'hilal',
      ad: 'Hilal',
      svg: '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="16" fill="#162447"/><path d="M21 10a8 8 0 1 0 5 14 6.5 6.5 0 1 1-5-14z" fill="#e5be5e"/><circle cx="24" cy="14" r="1.8" fill="#fff3cf"/></svg>'
    },
    {
      id: 'kitap',
      ad: 'Kitap',
      svg: '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="16" fill="#28564e"/><path d="M9 13c3-1.5 6-1 9 1 3-2 6-2.5 9-1v11c-3-1.5-6-1-9 1-3-2-6-2.5-9-1V13z" fill="#faf5e8" stroke="#e5be5e" stroke-width="1.2"/><line x1="18" y1="14" x2="18" y2="25" stroke="#a87e1c" stroke-width="1.2"/></svg>'
    },
    {
      id: 'kandil',
      ad: 'Kandil',
      svg: '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="16" fill="#3c2638"/><path d="M18 8c2 2.5 3 4 3 5.5a3 3 0 0 1-6 0c0-1.5 1-3 3-5.5z" fill="#f0d793"/><path d="M13 18h10l-1.5 8h-7L13 18z" fill="#e5be5e" stroke="#fff3cf" stroke-width="1.1"/></svg>'
    },
    {
      id: 'cini',
      ad: 'Yıldız',
      svg: '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="16" fill="#1b3a5c"/><path d="M18 7l2.8 5.2L26 10l-2.2 5.2L29 18l-5.2 2.8L26 26l-5.2-2.2L18 29l-2.8-5.2L10 26l2.2-5.2L7 18l5.2-2.8L10 10l5.2 2.2L18 7z" fill="#e5be5e" stroke="#fff3cf" stroke-width="1"/></svg>'
    }
  ];

  var seciliAvatarId = 'kalem';

  function avatarBul(id) {
    for (var i = 0; i < AVATARLAR.length; i++) {
      if (AVATARLAR[i].id === id) return AVATARLAR[i];
    }
    return AVATARLAR[0];
  }

  function profilOku() {
    var p = Y.guvenliOku('profil', null);
    if (p && typeof p === 'object') return p;
    return null;
  }

  function profilUygula() {
    var p = profilOku();
    var rozet = document.getElementById('yolcuRozeti');
    var avEl = document.getElementById('yolcuAvatarKucuk');
    var selamEl = document.getElementById('yolcuSelam');
    var aciklamaEl = document.getElementById('kapiAciklama');

    if (p && (p.ad || p.avatar)) {
      var av = avatarBul(p.avatar);
      if (rozet) rozet.hidden = false;
      if (avEl) avEl.innerHTML = av.svg;
      if (selamEl) {
        selamEl.textContent = p.ad ? ('Hoş geldin, ' + p.ad + '!') : ('Hoş geldin! (' + av.ad + ')');
      }
      if (aciklamaEl) {
        var hitap = p.ad ? ('Hoş geldin ' + Y.htmlKacis(p.ad) + '.') : 'Hoş geldin.';
        aciklamaEl.innerHTML =
          hitap + ' Bu dijital kütüphanede 17. yüzyıl şairi Nâbî\'nin <em>Hayriyye</em> adlı öğüt kitabından ' +
          'seçilmiş 365 beyti özgün metinleri ve günümüz Türkçesiyle inceleyebilir, arama yapabilir ve rehberle ' +
          'sohbet ederek keşfedebilirsin.';
      }
    } else {
      if (rozet) rozet.hidden = true;
      if (aciklamaEl) {
        aciklamaEl.innerHTML =
          'Hoş geldiniz. Bu dijital kütüphanede 17. yüzyıl şairi Nâbî\'nin <em>Hayriyye</em> adlı öğüt kitabından ' +
          'seçilmiş 365 beyti özgün metinleri ve günümüz Türkçesiyle inceleyebilir, arama yapabilir ve rehberle ' +
          'sohbet ederek keşfedebilirsiniz.';
      }
    }

    if (window.Sohbet && window.Sohbet.profilGuncellendi) {
      window.Sohbet.profilGuncellendi();
    }
  }

  function avatarIzgarasiniCiz() {
    var grid = document.getElementById('avatarGrid');
    if (!grid) return;
    grid.innerHTML = AVATARLAR.map(function (a) {
      var secili = a.id === seciliAvatarId;
      return (
        '<button type="button" class="avatar-sec-btn' + (secili ? ' secili' : '') + '" data-avatar-sec="' + a.id + '" role="radio" aria-checked="' + (secili ? 'true' : 'false') + '">' +
          a.svg +
          '<span>' + a.ad + '</span>' +
        '</button>'
      );
    }).join('');
  }

  function profilModalAc() {
    var ortu = document.getElementById('profilModalOrtu');
    var girdi = document.getElementById('profilAdGirdi');
    var silBtn = document.getElementById('profilSifirlaBtn');
    if (!ortu) return;
    var mevcut = profilOku();
    seciliAvatarId = (mevcut && mevcut.avatar) ? mevcut.avatar : 'kalem';
    if (girdi) girdi.value = (mevcut && mevcut.ad) ? mevcut.ad : '';
    if (silBtn) silBtn.hidden = !(mevcut && (mevcut.ad || mevcut.avatar));
    avatarIzgarasiniCiz();
    ortu.hidden = false;
    if (girdi) {
      window.setTimeout(function () { girdi.focus(); }, 60);
    }
  }

  function profilModalKapat() {
    var ortu = document.getElementById('profilModalOrtu');
    if (ortu) ortu.hidden = true;
  }

  function profilKurulumunuBagla() {
    var form = document.getElementById('profilForm');
    var atlaBtn = document.getElementById('profilAtlaBtn');
    var kapatBtn = document.getElementById('profilModalKapat');
    var silBtn = document.getElementById('profilSifirlaBtn');
    var duzenleBtn = document.getElementById('profilDuzenleBtn');
    var ortu = document.getElementById('profilModalOrtu');
    var grid = document.getElementById('avatarGrid');

    if (grid) {
      grid.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-avatar-sec]');
        if (!btn) return;
        seciliAvatarId = btn.getAttribute('data-avatar-sec');
        avatarIzgarasiniCiz();
      });
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var girdi = document.getElementById('profilAdGirdi');
        var ad = girdi ? girdi.value.trim().slice(0, 24) : '';
        Y.guvenliYaz('profil', { ad: ad, avatar: seciliAvatarId, tamamlandi: true });
        profilUygula();
        profilModalKapat();
        Y.bildirimGoster(ad ? ('Hoş geldin, ' + ad + '!') : 'Avatarın kaydedildi.');
      });
    }

    if (atlaBtn) {
      atlaBtn.addEventListener('click', function () {
        Y.guvenliYaz('profil', { ad: '', avatar: '', tamamlandi: true });
        profilUygula();
        profilModalKapat();
        Y.bildirimGoster('İsimsiz olarak devam ediliyor.');
      });
    }

    if (silBtn) {
      silBtn.addEventListener('click', function () {
        Y.guvenliYaz('profil', { ad: '', avatar: '', tamamlandi: false });
        profilUygula();
        profilModalKapat();
        Y.bildirimGoster('Profil bilgileri silindi.');
      });
    }

    if (kapatBtn) kapatBtn.addEventListener('click', profilModalKapat);
    if (duzenleBtn) duzenleBtn.addEventListener('click', profilModalAc);
    if (ortu) {
      ortu.addEventListener('click', function (e) {
        if (e.target === ortu) profilModalKapat();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') profilModalKapat();
    });
  }

  window.Profil = {
    oku: profilOku,
    adGetir: function () {
      var p = profilOku();
      return (p && p.ad) ? p.ad : '';
    },
    avatarSvg: function () {
      var p = profilOku();
      return p && p.avatar ? avatarBul(p.avatar).svg : '';
    },
    modalAc: profilModalAc
  };

  function girisKapisiniBaslat() {
    var sahne = document.getElementById('kitapSahne');
    var muhur = document.getElementById('kitapMuhur');
    var tekrarBtn = document.getElementById('kapiTekrarBtn');
    if (!sahne) return;

    function kapiyiAc() {
      if (sahne.classList.contains('acik')) return;
      sahne.classList.add('acik');

      var mevcut = profilOku();
      if (!mevcut || !mevcut.tamamlandi) {
        var hareketAz = document.documentElement.getAttribute('data-motion') === 'reduced' ||
          (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        window.setTimeout(profilModalAc, hareketAz ? 80 : 620);
      }
    }

    if (muhur) {
      muhur.addEventListener('click', kapiyiAc);
    }

    var kanatlar = sahne.querySelectorAll('.kitap-kanat');
    for (var i = 0; i < kanatlar.length; i++) {
      kanatlar[i].addEventListener('click', kapiyiAc);
    }

    if (tekrarBtn) {
      tekrarBtn.addEventListener('click', function () {
        sahne.classList.remove('acik');
      });
    }
  }

  function baslat() {
    // Kaydedilmiş erişilebilirlik tercihleri
    var kayitliTema = Y.guvenliOku('tema', 'light');
    temaUygula(kayitliTema === 'dark' ? 'dark' : 'light');

    var kayitliYazi = Y.guvenliOku('yazi_boyut', 'md');
    yaziBoyutUygula(kayitliYazi);

    var kayitliHareket = Y.guvenliOku('hareket_azalt', false);
    hareketUygula(Boolean(kayitliHareket));

    // Kütüphane ve veri modülü
    if (window.Kutuphane && window.Kutuphane.baslat) {
      window.Kutuphane.baslat();
    }

    // Sohbet robotu ("Yol Arkadaşı")
    if (window.Sohbet && window.Sohbet.baslat) {
      window.Sohbet.baslat();
    }

    // Karar Kavşağı (İkilem Oyunu)
    if (window.IkilemOyunu && window.IkilemOyunu.baslat) {
      window.IkilemOyunu.baslat();
    }

    // Oyunlar ve Rozet Sistemi
    if (window.Oyunlar && window.Oyunlar.baslat) {
      window.Oyunlar.baslat();
    }

    // 25 Seçkin Beyit ve Özel Oyunları
    if (window.Secki25 && window.Secki25.baslat) {
      window.Secki25.baslat();
    }

    // Giriş kapısı ve profil/avatar ekranı
    profilKurulumunuBagla();
    profilUygula();
    girisKapisiniBaslat();

    // Gece modu düğmesi
    var temaBtn = document.getElementById('temaBtn');
    if (temaBtn) {
      temaBtn.addEventListener('click', function () {
        var suAn = document.documentElement.getAttribute('data-theme');
        temaUygula(suAn === 'dark' ? 'light' : 'dark');
      });
    }

    // Yazı büyütme düğmesi (döngüsel: md → lg → xl → sm → md)
    var yaziBtn = document.getElementById('yaziBoyutBtn');
    if (yaziBtn) {
      yaziBtn.addEventListener('click', function () {
        var mevcut = document.documentElement.getAttribute('data-font-scale') || 'md';
        var idx = YAZI_KADEMELERI.indexOf(mevcut);
        var sonraki = YAZI_KADEMELERI[(idx + 1) % YAZI_KADEMELERI.length];
        yaziBoyutUygula(sonraki);
        var adlar = { sm: 'Küçük', md: 'Normal', lg: 'Büyük', xl: 'Çok Büyük' };
        Y.bildirimGoster('Yazı boyutu: ' + adlar[sonraki]);
      });
    }

    // Hareket azaltma düğmesi
    var hareketBtn = document.getElementById('hareketBtn');
    if (hareketBtn) {
      hareketBtn.addEventListener('click', function () {
        var mevcut = document.documentElement.getAttribute('data-motion') === 'reduced';
        hareketUygula(!mevcut);
        Y.bildirimGoster(!mevcut ? 'Animasyonlar azaltıldı.' : 'Animasyonlar açıldı.');
      });
    }

    // Tüm [data-git] bağlantıları
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-git]');
      if (btn) {
        bolumGoster(btn.getAttribute('data-git'));
      }
    });

    // Daha Fazla çekmecesi
    var altDahaBtn = document.getElementById('altDahaBtn');
    var dahaKapatBtn = document.getElementById('dahaKapatBtn');
    var dahaOrtu = document.getElementById('dahaPanelOrtu');
    if (altDahaBtn) altDahaBtn.addEventListener('click', dahaPanelAc);
    if (dahaKapatBtn) dahaKapatBtn.addEventListener('click', dahaPanelKapat);
    if (dahaOrtu) {
      dahaOrtu.addEventListener('click', function (e) {
        if (e.target === dahaOrtu) dahaPanelKapat();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') dahaPanelKapat();
    });

    bolumGoster('giris');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', baslat);
  } else {
    baslat();
  }
})();
