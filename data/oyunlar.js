/* ==========================================================================
   Oyunlar Verisi — Başlangıç Sorusu, Bilgi Yarışması (15 soru),
   Kelime Avı havuzu (24 kelime) ve Rozetler (7 rozet)
   NOT: Tüm sorular "Rehber notu" niteliğindedir; beyitlere yapılan atıflar
   window.HAYRIYYE kaynağından birebir doğrulanmıştır.
   ========================================================================== */

window.OYUNLAR_VERI = {
  /* Oyunlar sayfasının en başında çıkan karşılama sorusu */
  girisSorusu: {
    soru: "Oyunlara başlamadan önce küçük bir ısınma: Hayriyye kimin eseridir ve hangi amaçla yazılmıştır?",
    secenekler: [
      "Fuzûlî'nin, aşk acısını anlatmak için yazdığı bir gazel divanıdır.",
      "Nâbî'nin, oğlu Ebü'l-Hayr Mehmet Çelebi'ye ahlaki ve hayata dair öğütler vermek amacıyla yazdığı bir nasihatnâmedir.",
      "Bâkî'nin, yalnızca savaş tarihini anlatmak için yazdığı bir fetihnâmedir.",
      "Nedîm'in, Lâle Devri eğlencelerini anlatan şarkılar kitabıdır."
    ],
    dogru: 1,
    aciklama: "Doğru! Hayriyye, 17. yüzyıl divan şairi Nâbî'nin Halep'te iken oğlu Ebü'l-Hayr Mehmet Çelebi'ye ahlaki, dinî ve toplumsal öğütler vermek amacıyla yazdığı ünlü bir nasihatnâmedir."
  },

  bilgiYarismasi: [
    {
      soru: "Hayriyye kimin eseridir ve kime hitaben kaleme alınmıştır?",
      secenekler: [
        "Nef'î — Padişaha hitaben",
        "Nâbî — Oğlu Ebü'l-Hayr Mehmet Çelebi'ye hitaben",
        "Şeyh Galib — Dervişlere hitaben",
        "Fuzûlî — Kardeşine hitaben"
      ],
      dogru: 1,
      aciklama: "Nâbî, Hayriyye'yi Halep'te bulunduğu yıllarda oğlu Ebü'l-Hayr Mehmet Çelebi için bir öğüt kitabı olarak yazmıştır.",
      beyitNo: null
    },
    {
      soru: "Nâbî'nin bu kütüphanede yer alan Hayriyye eseri hangi nazım biçimiyle kaleme alınmıştır?",
      secenekler: ["Gazel", "Kaside", "Mesnevi", "Rubaî"],
      dogru: 2,
      aciklama: "Hayriyye, her beyti kendi içinde kafiyeli olan mesnevi biçimiyle ve 'bahis' başlıklarıyla yazılmıştır.",
      beyitNo: null
    },
    {
      soru: "Hayriyye, aruzun hangi kalıbıyla yazılmıştır?",
      secenekler: [
        "Mef'ûlü Mefâîlü Mefâîlü Feûlün",
        "Feilâtün Feilâtün Feilün",
        "Fâilâtün Fâilâtün Fâilâtün Fâilün",
        "Müfteilün Müfteilün Fâilün"
      ],
      dogru: 1,
      aciklama: "Hayriyye, akıcı ve öğretici anlatıma uygun olan 'Feilâtün Feilâtün Feilün' kalıbıyla kaleme alınmıştır.",
      beyitNo: null
    },
    {
      soru: "480. beytte geçen “Kîmyâ-yı şeref istiğnâdur” dizesinde şerefin özü olarak ne gösterilir?",
      secenekler: ["Hırs ve tama", "Tok gözlülük (istiğnâ)", "Sürekli şaka yapmak", "Çok konuşmak"],
      dogru: 1,
      aciklama: "480. beyit: “Sâhib-i hırs u tama' rüsvâdur / Kîmyâ-yı şeref istiğnâdur.”",
      beyitNo: 480
    },
    {
      soru: "Bu kütüphanedeki 13 bahisten biri olmayan seçenek hangisidir?",
      secenekler: [
        "Matlab-ı Kâide-i İstiğnâ",
        "Der-beyân-ı şeref-i hulk-i hasen",
        "Der-beyân-ı şeref-i sabr u şekîb",
        "Der-beyân-ı sıfat-ı ticâret"
      ],
      dogru: 3,
      aciklama: "Kütüphanemizde İslam'ın şartları, şehadet, namaz, oruç, hac, zekât/sadaka, istiğnâ, mizah/hezl, güzel huy, yalan/nifâk, sabır, lâf taşıma ve hayır duası bahisleri bulunur.",
      beyitNo: null
    },
    {
      soru: "159. beytte Nâbî, oruç (savm) ibadetine neden gösterişin (riyanın) karışamayacağını söyler?",
      secenekler: [
        "Yalnızca gece tutulduğu için",
        "Gizli tutulabilen bir ibadet olduğu için",
        "Çok kısa sürdüğü için",
        "Topluca yapıldığı için"
      ],
      dogru: 1,
      aciklama: "159. beyit: “Savmdur kâbil-i ketm ü ahfâ / Dahle fursat bulamaz savma riyâ.”",
      beyitNo: 159
    },
    {
      soru: "269. beytte “Sanadur her kime itsen ihsân” dizesiyle Nâbî neyi anlatır?",
      secenekler: [
        "İyiliği yalnızca zenginlere yapmayı",
        "Kime iyilik edersen aslında kendine etmiş olduğunu",
        "İyiliği herkese duyurmayı",
        "Kimseden selam almamayı"
      ],
      dogru: 1,
      aciklama: "269. beyit: İyiliğin karşılığının yine iyiliği yapan kişiye döneceğini vurgular.",
      beyitNo: 269
    },
    {
      soru: "511. beytte Nâbî, “Dostı itme latîfeyle fedâ” sözüyle neyi öğütler?",
      secenekler: [
        "Dostunu bir şaka uğruna feda etmemeyi",
        "Her gün uzun şakalar yapmayı",
        "Dostlardan uzak durmayı",
        "Sırrını herkese anlatmayı"
      ],
      dogru: 0,
      aciklama: "511. beyit: Tuz-ekmek hakkını ve dostluğu kırıcı şakalar yüzünden kaybetmemek gerektiğini söyler.",
      beyitNo: 511
    },
    {
      soru: "556. beytte geçen “Hande-rûluk” ve “Türş-rûluk” kavramları hangi karşıtlığı anlatır?",
      secenekler: [
        "Cömertlik – cimrilik",
        "Güler yüzlülük – surat ekşitme",
        "Sabır – acele",
        "Doğruluk – yalan"
      ],
      dogru: 1,
      aciklama: "556. beyit: “Hande-rûluk eser-i rahmetdür / Türş-rûluk sebeb-i nefretdür.”",
      beyitNo: 556
    },
    {
      soru: "611. beytte Nâbî, insanda bir dil ve iki kulak bulunmasından nasıl bir öğüt çıkarır?",
      secenekler: [
        "İki söyle, bir sus",
        "Bir söyle, iki sus (daha çok dinle)",
        "Herkesin sözünü kes",
        "Sözünü üç kez tekrarla"
      ],
      dogru: 1,
      aciklama: "611. beyit: “Olur insânda zebân bir iki gûş / Sen dahi söyle bir ol iki hamûş.”",
      beyitNo: 611
    },
    {
      soru: "627. beytte Nâbî'nin en büyük günahlardan biri saydığı “kesr-i hâtır” ne demektir?",
      secenekler: ["Gönül kırmak", "Çok uyumak", "Acele yürümek", "Şiir ezberlememek"],
      dogru: 0,
      aciklama: "627. beyit: “Kesr-i hâtır günehün ekberidür / Cümle-i mâsıyetün bed-teridür.”",
      beyitNo: 627
    },
    {
      soru: "852. beyte göre sürekli ve aşırı yemin etmek (“fart-ı yemîn”) neyin göstergesidir?",
      secenekler: ["Büyük bilginliğin", "Sözün güvenilirliğinin", "Yalanın / güvensizliğin", "Sabrın"],
      dogru: 2,
      aciklama: "852. beyit: Çok yemin edenin sözü güven vermez; aşırı yemin yalanının tanığı sayılır.",
      beyitNo: 852
    },
    {
      soru: "1032. beytte geçen “miftâh-ı ferec” tamlaması neyi niteler?",
      secenekler: ["Sabrı (sıkıntıdan sonraki ferahlık anahtarı)", "Kibri", "Gıybeti", "Yemini"],
      dogru: 0,
      aciklama: "1032. beyit: “Sabr kıl itme umûrunda şitâb / Sabr miftâh-ı ferecdür ber-bâb.”",
      beyitNo: 1032
    },
    {
      soru: "1489. beytte Nâbî, “Eyle sandûk-ı emânet deheni” diyerek neyi vurgular?",
      secenekler: [
        "Her duyulanı hemen anlatmayı",
        "Ağzını emanet sandığı gibi tutup sır/söz taşımamayı",
        "Sürekli yemin etmeyi",
        "Yüksek sesle konuşmayı"
      ],
      dogru: 1,
      aciklama: "1489. beyit: Bir meclisten diğerine söz taşımamayı ve ağzı emanet sandığı gibi korumayı öğütler.",
      beyitNo: 1489
    },
    {
      soru: "1597. beytte yer alan hayır duasında Nâbî, evine neyin toplanmasını ve kesesine neyin girmemesini diler?",
      secenekler: [
        "Hayır ve bereketin toplanmasını, rüşvet malının girmemesini",
        "Yalnızca şöhret toplanmasını",
        "Çok fazla borç birikmesini",
        "Sürekli kavga olmasını"
      ],
      dogru: 0,
      aciklama: "1597. beyit: “Cem' olup hâneye hayr u bereket / Girmeye kîsene mâl u rüşvet.”",
      beyitNo: 1597
    }
  ],

  /* Kelime Avı için yalın harfli 7 harfe kadar sözcükler */
  kelimeAviHavuzu: [
    { goster: "SABIR", bul: "SABIR", anlam: "Zorluklara dayanma, acele etmeden bekleme." },
    { goster: "EDEP", bul: "EDEP", anlam: "Görgü, terbiye ve ölçülü davranış." },
    { goster: "VEFA", bul: "VEFA", anlam: "Sözünde durma, dostluğun hakkını gözetme." },
    { goster: "HİLM", bul: "HİLM", anlam: "Yumuşak huyluluk, sakin ve hoşgörülü tavır." },
    { goster: "RİYA", bul: "RİYA", anlam: "Gösteriş, olduğundan farklı görünme." },
    { goster: "GÛŞ", bul: "GUŞ", anlam: "Kulak; mecazen dinleme." },
    { goster: "MİZAH", bul: "MİZAH", anlam: "Güldürü, şaka ve nükte." },
    { goster: "KİBR", bul: "KİBR", anlam: "Büyüklenme, kendini üstün görme." },
    { goster: "GIYBET", bul: "GIYBET", anlam: "Birinin arkasından hoşlanmayacağı söz söyleme." },
    { goster: "EMANET", bul: "EMANET", anlam: "Güvenilip korunması istenen söz veya eşya." },
    { goster: "FİTNE", bul: "FİTNE", anlam: "İnsanları birbirine düşüren kargaşa." },
    { goster: "KELAM", bul: "KELAM", anlam: "Söz, ifade." },
    { goster: "KİZB", bul: "KİZB", anlam: "Yalan, gerçeğe aykırı söz." },
    { goster: "BEZM", bul: "BEZM", anlam: "Meclis, sohbet ortamı." },
    { goster: "DEHEN", bul: "DEHEN", anlam: "Ağız." },
    { goster: "ŞERM", bul: "ŞERM", anlam: "Utanma duygusu, hayâ." },
    { goster: "ZEKAT", bul: "ZEKAT", anlam: "Malın belli bir oranını ihtiyaç sahiplerine verme ibadeti." },
    { goster: "SADAKA", bul: "SADAKA", anlam: "Gönülden yapılan karşılıksız yardım ve iyilik." },
    { goster: "İHSAN", bul: "İHSAN", anlam: "İyilik, bağış ve güzellikle davranma." },
    { goster: "ŞÜKÜR", bul: "ŞÜKÜR", anlam: "Verilen nimetlere gönülden teşekkür etme." },
    { goster: "HİKMET", bul: "HİKMET", anlam: "Bilgelik, olayların ardındaki derin anlam." },
    { goster: "NİMET", bul: "NİMET", anlam: "İnsana verilen her türlü iyilik ve rızık." },
    { goster: "HUZUR", bul: "HUZUR", anlam: "Gönül rahatlığı ve dinginlik." },
    { goster: "SAVM", bul: "SAVM", anlam: "Oruç ibadeti." }
  ],

  rozetler: [
    {
      id: "kalem",
      ad: "Kalem",
      aciklama: "İlk oyunu tamamladın veya ilk ikilemde karar verdin.",
      ikon: "kalem"
    },
    {
      id: "divit",
      ad: "Divit",
      aciklama: "En az 2 farklı oyunu tamamladın.",
      ikon: "divit"
    },
    {
      id: "hattat",
      ad: "Hattat",
      aciklama: "Bilgi yarışmasında 15 sorudan en az 11'ini doğru bildin.",
      ikon: "hattat"
    },
    {
      id: "hafiz",
      ad: "Söz Üstadı",
      aciklama: "Mısra veya beyit–anlam eşleştirmede tam puan (6/6) aldın.",
      ikon: "yildiz"
    },
    {
      id: "arif",
      ad: "Ârif",
      aciklama: "Değer Eşleştirme oyununu tamamladın.",
      ikon: "yildiz"
    },
    {
      id: "hakim",
      ad: "Hakîm",
      aciklama: "Karar Kavşağı'nda en az 10 ikilem senaryosunu tamamladın.",
      ikon: "terazi"
    },
    {
      id: "muellif",
      ad: "Müellif",
      aciklama: "5 oyunun tamamını oynayıp tamamladın.",
      ikon: "kitap"
    }
  ]
};
