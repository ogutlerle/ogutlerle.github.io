/* ==========================================================================
   Yol Arkadaşı — Kural Tabanlı Sohbet Sözlüğü, Niyet Kuralları, Güvenlik
   Anahtar Kelimeleri, Hazır Sorular, Mini Sorular ve Mini İkilemler.
   Hiçbir veri dış servise gönderilmez veya kaydedilmez.
   ========================================================================== */

window.SOHBET_VERI = {
  acilisMesaji:
    "Ben Nâbî değilim; Hayriyye'den seçilmiş beyitlerle yanıt veren dijital bir rehberim. Ey aziz dost, merak ettiğin bir konuyu yazabilir, bir beyit numarası sorabilir (örneğin “480. beyti açıkla”), bir kavram öğrenebilir ya da benden mini bir soru isteyebilirsin.",

  hazirSorular: [
    "Tok gözlülük hakkında öğüt ver",
    "480. beyti açıkla",
    "Gönül kırmakla ilgili beyit getir",
    "Arkadaşım dedikodu yapıyor",
    "İstiğnâ nedir?",
    "Bana mini soru sor",
    "İkilem başlat",
    "Sabredemiyorum, ne yapmalıyım?"
  ],

  /* Güvenlik filtresi — EN YÜKSEK ÖNCELİK (beyitle geçiştirilmez!) */
  guvenlikKelimeleri: [
    "intihar", "kendimi oldur", "kendime zarar", "olmek istiyorum", "yasamak istemiyorum",
    "bileklerimi", "canima kiy", "hayatima son", "kendimi kes", "kendimi as",
    "dayak yiyorum", "beni dovuyor", "evde siddet", "siddet goruyorum", "tecavuz",
    "istismar", "taciz", "dokundu bana", "tehdit ediyor", "zorla tutuyor",
    "cok kotuyum dayanamiyorum", "artik dayanamiyorum", "her sey bitsin", "biktım yasamaktan",
    "biktim yasamaktan", "agir sikinti", "umutsuzluk icindeyim", "kimse sevmiyor olsem"
  ],

  guvenlikYaniti: {
    baslik: "Yanında Yalnız Değilsin — Lütfen Bir Yetişkine Ulaş",
    mesaj:
      "Bu yaşadıkların bir beyitle geçiştirilecek şeyler değil; senin güvende ve iyi olman her şeyden önce gelir. Lütfen yaşadıklarını hemen güvendiğin bir yetişkine (ailenden biri ya da güvendiğin bir öğretmen) ve okul rehberlik servisine anlat. Acil bir durum ya da tehlike varsa vakit kaybetmeden 112 Acil Çağrı Merkezi'ni ara."
  },

  /* Sohbet içi kavram açıklamaları (edebî kavramlar + kontrol uyarılı notlar) */
  kavramlar: [
    {
      anahtarlar: ["hikemi siir", "hikemi", "didaktik siir"],
      ad: "Hikemî Şiir",
      aciklama: "Okuyucuya düşünmeyi, ölçülü davranmayı ve hayat dersi çıkarmayı hedefleyen bilgece şiir anlayışıdır. Nâbî bu anlayışın önde gelen temsilcilerindendir."
    },
    {
      anahtarlar: ["nasihatname", "pendname", "ogut kitabi"],
      ad: "Nasihatnâme (Pendnâme)",
      aciklama: "Gençlere veya yöneticilere ahlaki ve toplumsal öğütler vermek için yazılan eser türüdür. Hayriyye bu geleneğin önemli örneklerindendir."
    },
    {
      anahtarlar: ["mesnevi"],
      ad: "Mesnevi",
      aciklama: "Her beyti kendi içinde kafiyeli (aa, bb, cc...) olan uzun nazım biçimidir. Hayriyye de mesnevi biçiminde ve 'bahis' başlıklarıyla yazılmıştır."
    },
    {
      anahtarlar: ["hayriyye"],
      ad: "Hayriyye",
      aciklama: "Nâbî'nin oğluna hitaben yazdığı öğüt kitabıdır. Bu kütüphanede 13 bahiste toplam 365 beyit yer alır."
    },
    {
      anahtarlar: ["nabi"],
      ad: "Nâbî",
      aciklama: "17. yüzyılda yaşamış (1642–1712), hikemî (hakîmâne) şiir tarzının ve 'Nâbî ekolü'nün öncüsü olan divan şairidir. Ayrıntılar ve eserleri için 'Nâbî'nin Dünyası' bölümüne bakabilirsin."
    },
    {
      anahtarlar: ["beyit"],
      ad: "Beyit",
      aciklama: "Divan şiirinde anlam bakımından kendi içinde bütünlük taşıyan iki mısralık (ikilik) nazım birimidir."
    },
    {
      anahtarlar: ["bahis"],
      ad: "Bahis",
      aciklama: "Mesnevi ve nasihatnâme türü eserlerde her konunun işlendiği bölüme verilen addır. Kütüphanemizde 13 bahis vardır."
    }
  ],

  /* Değer bazlı anahtar kelime ve eş anlamlı sözlüğü */
  konuEslesmeleri: [
    {
      degerId: "istigna",
      baslik: "İstiğnâ (Tok Gözlülük ve Kanaat)",
      kelimeler: [
        "istigna", "tok gozlu", "tokgozlu", "kanaat", "acgozlu", "hirs", "tama",
        "minnet", "el acma", "para", "zengin", "fakir", "yetin", "tuketim",
        "gosteris tuketimi", "pahali", "alisveris", "kiskan", "ozendim", "imren",
        "rizik", "ihtiyac", "dilen", "borc", "marka", "esya"
      ],
      ornekBeyitler: [480, 478, 493, 501, 503],
      rehberYorum: "Ey aziz dost, Nâbî insanın onurunu koruması için hırstan uzak durmayı ve elindekiyle yetinmeyi öğütler."
    },
    {
      degerId: "vefa",
      baslik: "Vefa ve Sözünde Durmak",
      kelimeler: [
        "vefa", "sozunde dur", "soz ver", "vaat", "vade", "sozumu tut", "iyilik",
        "karsilik", "tesekkur", "dostluk", "hakki", "unutma", "ihanet", "guven"
      ],
      ornekBeyitler: [506, 507, 504, 505, 511],
      rehberYorum: "Verilen sözü bir borç bilmek ve gerçek dostluğun hakkını gözetmek güvenin temelidir."
    },
    {
      degerId: "mizah",
      baslik: "Mizah ve Şaka Adabı",
      kelimeler: [
        "saka", "mizah", "espri", "dalga", "alay", "guldu", "gulduru", "latife",
        "hezl", "komik", "dalga gec", "zorbalik", "lakap", "kirici saka"
      ],
      ornekBeyitler: [510, 511, 514, 516, 517],
      rehberYorum: "Nâbî güler yüzü sever ama şakanın dostluğu zedeleyen bir oka dönüşmemesi konusunda uyarır."
    },
    {
      degerId: "dedikodu",
      baslik: "Gıybet ve Söz Taşımamak",
      kelimeler: [
        "dedikodu", "giybet", "laf tasi", "soz tasi", "arkasindan konus", "fitne",
        "cekistir", "gammaz", "kogucu", "ekran goruntusu", "grup", "whatsapp",
        "sosyal medya", "yay", "soylenti", "ifsa", "nemmam"
      ],
      ornekBeyitler: [523, 1485, 1489, 1505, 1509],
      rehberYorum: "Bir meclisten diğerine söz taşımak, iki kişi arasına ateş bırakmak gibidir; dostluğu içten içe yıpratır."
    },
    {
      degerId: "guzel_huy",
      baslik: "Güzel Huy ve Güler Yüz",
      kelimeler: [
        "guzel huy", "iyi huy", "guler yuz", "ahlak", "catik kas", "somurt",
        "kaba", "sert", "yumusak", "nezaket", "arkadas edin", "sevil", "gecim",
        "kavga", "sinir", "ofke", "kizgin", "mudara", "hosgoru", "saygi"
      ],
      ornekBeyitler: [552, 553, 556, 593, 618],
      rehberYorum: "Ey aziz dost, Nâbî'ye göre güler yüz ve yumuşak tavır, kapalı kapıları bile açan bir anahtar gibidir."
    },
    {
      degerId: "tevazu",
      baslik: "Alçak Gönüllülük (Tevazu)",
      kelimeler: [
        "kibir", "gurur", "egos", "ego", "hava at", "ustun", "buyuklen",
        "alcak gonul", "alcakgonul", "tevazu", "ovgu", "ovul", "begen", "makam",
        "lider", "baskan", "bosa", "simar", "ukala"
      ],
      ornekBeyitler: [558, 560, 563, 567, 600],
      rehberYorum: "Yüksekte olmak insanı büyütmez; asıl yücelik alçak gönüllü davranabilmektir."
    },
    {
      degerId: "edep",
      baslik: "Edep ve Hayâ",
      kelimeler: [
        "edep", "haya", "utan", "terbiye", "gorgu", "saygisiz", "sinir", "uslup",
        "ortam", "meclis", "davet", "arkadas cevresi", "cotu ortam", "kotu ortam"
      ],
      ornekBeyitler: [579, 581, 582, 605, 604],
      rehberYorum: "Edep insanın görünmez süsüdür; doğru ortamı seçmek de bu süsü korumanın bir yoludur."
    },
    {
      degerId: "sir_saklama",
      baslik: "Sır Saklama ve Emanet",
      kelimeler: [
        "sir", "sirrimi", "emanet", "gizli", "paylasma", "anlatti", "guvendim",
        "mahrem", "ifsa", "soz cikti", "agzi gevsek"
      ],
      ornekBeyitler: [597, 598, 1489, 1490, 1499],
      rehberYorum: "Nâbî ağzı bir 'emanet sandığı'na benzetir; her duyulan söz herkese aktarılmamalıdır."
    },
    {
      degerId: "soz_adabi",
      baslik: "Söz Adabı ve Ölçülülük",
      kelimeler: [
        "konus", "dinle", "sus", "soz", "az konus", "cok konus", "bos konus",
        "geveze", "sozumu kes", "dinlemiyor", "tartisma", "tekrar", "kelam",
        "iletisim", "ikna"
      ],
      ornekBeyitler: [608, 609, 611, 613, 618],
      rehberYorum: "İnsanda bir dil iki kulak vardır; ölçülü konuşmak ve sabırla dinlemek sözün kıymetini artırır."
    },
    {
      degerId: "gonul_kirmamak",
      baslik: "Gönül Kırmamak",
      kelimeler: [
        "gonul", "kalp", "kalp kir", "kirdim", "kirdi", "incit", "uzdum", "uzuldu",
        "ayibini", "yuzune vur", "affet", "ozur", "baris", "kustu", "kus",
        "keskin dil", "ahini al", "hatir"
      ],
      ornekBeyitler: [619, 624, 626, 627, 628],
      rehberYorum: "Hayriyye'de gönül kırmak çok büyük bir hata sayılır; kırılan bir kalbi onarmak ise en kıymetli iştir."
    },
    {
      degerId: "dogruluk",
      baslik: "Doğruluk ve Dürüstlük",
      kelimeler: [
        "yalan", "durust", "dogru", "kopya", "kandirdi", "kandir", "aldat",
        "yemin", "uydur", "sahte", "guvenilmez", "sinav", "hile", "kizb",
        "gercek", "inkar"
      ],
      ornekBeyitler: [835, 836, 839, 846, 852],
      rehberYorum: "Yalan bütün işlerin bozulmasına yol açar; doğruluğa dayanan söz ise daima aydınlık ve güvenilirdir."
    },
    {
      degerId: "riya_nifak",
      baslik: "Gösteriş ve İkiyüzlülükten Sakınmak",
      kelimeler: [
        "ikiyuzlu", "iki yuzlu", "riya", "riyakar", "gosteris", "sahte",
        "yaltak", "yuzune karsi", "rol yap", "samimiyetsiz", "taklit", "nifak",
        "begeni", "takipci", "hava at"
      ],
      ornekBeyitler: [600, 601, 603, 855, 599],
      rehberYorum: "Yüze karşı yapılan aşırı övgülere ve gösterişe kapılmadan samimi kalmayı bilmek gerekir."
    },
    {
      degerId: "sabr",
      baslik: "Sabır ve Hikmet",
      kelimeler: [
        "sabir", "sabret", "sabredemiyorum", "acele", "bekle", "stres", "sikinti",
        "bunald", "yoruldum", "zor", "sinav kaygisi", "basarisiz", "umut",
        "pes et", "vazgec", "karanlik", "cozum", "dayanma"
      ],
      ornekBeyitler: [1032, 1033, 1034, 1036, 1039],
      rehberYorum: "Nâbî sabrı, kilitli kapıları açan bir anahtara benzetir; en karanlık gece bile sabırla sabaha kavuşur."
    },
    {
      degerId: "ibadet",
      baslik: "İbadet ve Şükür",
      kelimeler: [
        "namaz", "oruc", "ramazan", "hac", "kabe", "sehadet", "ibadet", "sukur",
        "sukret", "abdest", "secde", "mirac", "savm", "salat"
      ],
      ornekBeyitler: [134, 159, 230, 145, 247],
      rehberYorum: "Nâbî ibadetleri yalnızca bir şekil değil, gönlü arındıran ve şükrü derinleştiren bir yol olarak anlatır."
    },
    {
      degerId: "comertlik",
      baslik: "Cömertlik ve Yardımlaşma",
      kelimeler: [
        "zekat", "sadaka", "comert", "yardim", "yoksul", "fakir", "yetim", "ac",
        "paylas", "ihsan", "misafir", "konuk", "iyilik", "basa kak"
      ],
      ornekBeyitler: [231, 235, 263, 264, 269],
      rehberYorum: "Kime iyilik edersen aslında kendine etmiş olursun; Nâbî iyiliğin gizli ve başa kakılmadan yapılmasını öğütler."
    },
    {
      degerId: "hayir_dua",
      baslik: "Hayır Dua ve İyilik Temennisi",
      kelimeler: [
        "dua", "hayir dua", "temenni", "helal", "bereket", "rusvet", "faiz",
        "huzur", "saglik", "omur"
      ],
      ornekBeyitler: [1589, 1591, 1597, 1604, 1619],
      rehberYorum: "Nâbî, eserinin sonunda oğluna huzurlu, ölçülü, helal kazançlı ve veren el olduğu bir ömür diler."
    }
  ],

  /* Sohbet içi mini sorular */
  miniSorular: [
    {
      soru: "480. beytte Nâbî, 'şereflilik kimyası (özü)' olarak neyi gösterir?",
      secenekler: ["Çok mal biriktirmeyi", "Tok gözlülüğü (istiğnâ)", "Sert konuşmayı"],
      dogru: 1,
      aciklama: "480. beyit: “Sâhib-i hırs u tama' rüsvâdur / Kîmyâ-yı şeref istiğnâdur.”",
      beyitNo: 480
    },
    {
      soru: "611. beytte Nâbî, insanda 'bir dil, iki kulak' olmasından hangi sonucu çıkarır?",
      secenekler: ["İki söyle bir dinle", "Bir söyle iki sus", "Hiç konuşma"],
      dogru: 1,
      aciklama: "611. beyit: “Olur insânda zebân bir iki gûş / Sen dahi söyle bir ol iki hamûş.”",
      beyitNo: 611
    },
    {
      soru: "1032. beytte 'miftâh-ı ferec' (sıkıntıdan sonraki sevinç anahtarı) olarak ne anılır?",
      secenekler: ["Acele etmek", "Sabır", "Övünmek"],
      dogru: 1,
      aciklama: "1032. beyit: “Sabr kıl itme umûrunda şitâb / Sabr miftâh-ı ferecdür ber-bâb.”",
      beyitNo: 1032
    },
    {
      soru: "1489. beytte Nâbî, ağzımızı neye benzetmemizi öğütler?",
      secenekler: ["Hızlı bir haberciye", "Emanet sandığına", "Açık bir pazara"],
      dogru: 1,
      aciklama: "1489. beyit: “Bezmden bezme götürme sühani / Eyle sandûk-ı emânet deheni.”",
      beyitNo: 1489
    },
    {
      soru: "510. beytte Nâbî'ye göre yergi ve aşırı mizahı alışkanlık edinmek neye yol açar?",
      secenekler: ["Dostların gocunmasına ve düşünceye kapılmasına", "Daha çok sevilmeye", "Sözün uzamasına"],
      dogru: 0,
      aciklama: "510. beyit: “Eyleme hezl ü mizâhı pîşe / Düşürür dostlarunı endîşe.”",
      beyitNo: 510
    }
  ],

  /* Sohbet içi kısa ikilem başlatıcılar */
  miniIkilemler: [
    {
      baslik: "Sınıf Grubunda Ekran Görüntüsü",
      durum: "Bir arkadaşın sana başka bir sınıf arkadaşının özel mesajının ekran görüntüsünü yolladı ve 'Kimseye söyleme ama şu hâle bak' yazdı. Ne yapardın?",
      secenekler: [
        {
          yazi: "Grupta paylaşmadan silerim ve arkadaşıma bunu doğru bulmadığımı söylerim.",
          sonuc: "Kırıcı bir söylentinin yayılmasını önlemiş ve güveni korumuş olursun; başlangıçta arkadaşın biraz şaşırabilir ama sınırını net görür.",
          beyitNo: 1489,
          soru: "Sen olsan bu sınırı arkadaşını kırmadan nasıl söylerdin?"
        },
        {
          yazi: "Başkalarına yollamam ama o an konuşup yorum yaparım.",
          sonuc: "Olay yayılmaz ama gıybete ortak olma riski doğar; arkadaşın bu tür mesajları sana göndermeye devam edebilir.",
          beyitNo: 523,
          soru: "Bir olaya yalnızca dinleyerek katılmak sence sorumluluk taşır mı?"
        },
        {
          yazi: "İki yakın arkadaşıma daha gösteririm, 'sakın yaymayın' derim.",
          sonuc: "Her yeni kişi, bilginin kontrolden çıkma ihtimalini artırır; güvendiğin kişilerin de birine söylemesi an meselesidir.",
          beyitNo: 598,
          soru: "İki kişinin bildiği bir şey sence hâlâ sır sayılır mı?"
        }
      ]
    },
    {
      baslik: "Arkadaşa Yapılan 'Şaka'",
      durum: "Tenefüste arkadaşın hakkında herkesi güldüren ama onun yüzünü asan bir espri aklına geldi. Ne yapardın?",
      secenekler: [
        {
          yazi: "Söylemekten vazgeçerim; ortamı başka bir konuyla yumuşatırım.",
          sonuc: "Anlık bir kahkahayı kaybetmiş olabilirsin ama bir dostunun kalbini ve güvenini korumuş olursun.",
          beyitNo: 511,
          soru: "Bir kahkaha ile bir dostluk tartılsa hangisi ağır basardı?"
        },
        {
          yazi: "Söylerim ama hemen ardından 'şaka yaptım, alınma' diye eklerim.",
          sonuc: "Söz bir kez söylendikten sonra etkisi hemen silinmeyebilir; arkadaşın gülümsese bile içinde kırgınlık kalabilir.",
          beyitNo: 514,
          soru: "'Şaka yaptım' demek kırılan bir gönlü tek başına onarmaya yeter mi?"
        },
        {
          yazi: "Yalnızken esprili bir dille takılırım ama kalabalıkta söylemem.",
          sonuc: "Toplum önünde utanma riskini azaltırsın; yine de karşındakinin tepkisini gözlemlemek önemlidir.",
          beyitNo: 517,
          soru: "Bir şakanın sınırını belirleyen en önemli işaret sence nedir?"
        }
      ]
    }
  ]
};
