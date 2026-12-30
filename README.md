# Öğütlerle Yol Arkadaşım

**Divan Edebiyatı – Nâbî – Hayriyye** konusunu lise öğrencileri için etkileşimli biçimde sunan, tamamen yerel (HTML, CSS, sade JavaScript) dijital kütüphane ve kural tabanlı rehber.

- **Framework, derleme adımı, sunucu, veritabanı, API anahtarı veya dış yapay zekâ servisi yoktur.**
- **Üyelik, çerez ve analitik yoktur.** Favoriler, tema/yazı boyutu ayarları, ikilem ilerlemesi ve rozetler yalnızca tarayıcının yerel hafızasında (`localStorage`, hata korumalı) saklanır.
- **Sohbet robotu** yazışmaları hiçbir yere gönderilmez ve kaydedilmez.

---

## Nasıl Açılır?
1. Proje klasöründeki `index.html` dosyasına çift tıklayarak doğrudan (`file://`) açabilirsiniz.
2. Tüm veri dosyaları `fetch` yerine `<script>` etiketiyle yüklendiği için internet olmadan da eksiksiz çalışır. (İnternet yoksa yazı tipleri otomatik olarak sistem yazı tipine düşer.)

## Nasıl Yayınlanır?
Herhangi bir statik barındırma hizmetine (ör. GitHub Pages, Netlify, Cloudflare Pages veya kurum içi statik web sunucusu) klasörün tamamını olduğu gibi yüklemeniz yeterlidir. Derleme veya kurulum adımı gerekmez; ana giriş dosyası `index.html`'dir.

## Dosya Yapısı
- `index.html` — Ana uygulama dosyası
- `css/tema.css`, `css/stil.css`, `css/oyunlar.css` — Osmanlı yazma eseri teması, mobil öncelikli düzen ve oyun/sohbet stilleri
- `data/beyitler.js` — Tek metin kaynağı (`window.HAYRIYYE`, 13 bahis, **365 beyit**)
- `data/nabi.js` — Nâbî'nin Dünyası (İskender Pala 2004, s. 1–9 esas alınarak hazırlandı)
- `data/etiketler.js` — 365 beytin 16 değer başlığı altındaki etiketleri
- `data/lugat.js` — Seçili 55 kelimelik lügatçe
- `data/sohbet.js` — "Yol Arkadaşı" niyet, eş anlamlı ve güvenlik sözlüğü
- `data/ikilemler.js` — Lise hayatından 12 ikilem senaryosu
- `data/oyunlar.js` — 10 soruluk bilgi yarışması, kelime avı havuzu ve 6 rozet
- `js/yardimci.js`, `js/kutuphane.js`, `js/sohbet.js`, `js/ikilemler.js`, `js/oyunlar.js`, `js/app.js` — Uygulama mantığı

## İnsan / Öğretmen Onayı Bekleyen İçerikler
Özgün `data/beyitler.js` dosyasına **hiçbir müdahale yapılmamıştır**. Eğitim materyali olarak dağıtılmadan önce aşağıdaki rehber içeriklerinin alan öğretmeni veya proje danışmanınca gözden geçirilmesi önerilir:
1. **`data/beyitler.js` günümüz Türkçesi aktarımı:** Yeni yüklenen dosya proje için yeniden yazıldığını belirttiğinden son redaksiyon kontrolü.
2. **`data/etiketler.js`:** 365 beyte atanan 16 değer etiketinin pedagojik uygunluğu.
3. **`data/lugat.js`:** 55 kelimenin kısa tanımlarının lise düzeyine uygunluğu.
4. **`data/ikilemler.js`:** 12 lise hayatı senaryosunun ve düşünme sorularının rehberlik açısından uygunluğu.
5. **`data/sohbet.js`:** Güvenlik yönlendirmesi (güvenilir yetişkin, okul rehberlik servisi, **112**) ve konu eşleştirme sözlüğü.
6. **`data/oyunlar.js`:** 10 bilgi yarışması sorusu ve kelime avı tanımları.
7. **Kaynakça basım yılı/sayfa bilgileri:** `index.html` içindeki *Eski Türk Edebiyatı Tarihi* ve *Divan Şiiri Yazıları* baskı yıllarının tamamlanması.
