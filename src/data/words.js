export const categories = [
  {
    name: "Şehirler",
    words: [
      "İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Adana", "Trabzon", "Erzurum", "Diyarbakır", "Gaziantep",
      "Paris", "Londra", "Roma", "Berlin", "Madrid", "Tokyo", "New York", "Moskova", "Pekin", "Sidney"
    ]
  },
  {
    name: "Meslekler",
    words: [
      "Doktor", "Hemşire", "Polis", "Asker", "Öğretmen", "Mühendis", "Mimar", "Avukat", "Savcı", "Hakim",
      "Aşçı", "Fırıncı", "Berber", "Kuaför", "Terzi", "Şoför", "Pilot", "Kaptan", "Çiftçi", "Marangoz"
    ]
  },
  {
    name: "Meyveler ve Sebzeler",
    words: [
      "Elma", "Armut", "Muz", "Kavun", "Karpuz", "Portakal", "Mandalina", "Limon", "Çilek", "Kiraz",
      "Domates", "Biber", "Patlıcan", "Salatalık", "Kabak", "Soğan", "Sarımsak", "Patates", "Havuç", "Ispanak"
    ]
  },
  {
    name: "Hayvanlar",
    words: [
      "Aslan", "Kaplan", "Leopar", "Kedi", "Köpek", "Kurt", "Tilkí", "Ayı", "Fil", "Gergedan",
      "Kartal", "Şahin", "Baykuş", "Yılan", "Timsah", "Kurbağa", "At", "Eşek", "İnek", "Koyun"
    ]
  },
  {
    name: "Sporlar",
    words: [
      "Futbol", "Basketbol", "Voleybol", "Hentbol", "Tenis", "Masa Tenisi", "Badminton", "Yüzme", "Sutopu",
      "Boks", "Güreş", "Halter", "Atletizm", "Bisiklet", "Jimnastik", "Okçuluk", "Eskrim", "Golf", "Kayak", "Snowboard"
    ]
  },
  {
    name: "Eşyalar",
    words: [
      "Masa", "Sandalye", "Koltuk", "Kanepe", "Yatak", "Dolap", "Halı", "Perde", "Televizyon", "Bilgisayar",
      "Telefon", "Tablet", "Buzdolabı", "Çamaşır Makinesi", "Bulaşık Makinesi", "Fırın", "Ocak", "Tencere", "Tava", "Tabak"
    ]
  },
  {
    name: "Ulaşım Araçları",
    words: [
      "Araba", "Otobüs", "Minibüs", "Kamyon", "Tır", "Motosiklet", "Bisiklet", "Tren", "Metro", "Tramvay",
      "Uçak", "Helikopter", "Balon", "Zeplin", "Gemi", "Vapur", "Tekne", "Yat", "Denizaltı", "Teleferik"
    ]
  },
  {
    name: "Mekanlar",
    words: [
      "Hastane", "Sağlık Ocağı", "Eczane", "Okul", "Dershane", "Üniversite", "Kütüphane", "Banka", "Postane", "Karakol",
      "Market", "Bakkal", "Manav", "Kasap", "Fırın", "Sinema", "Tiyatro", "Müze", "Stadyum", "Spor Salonu"
    ]
  }
];

export const getRandomCategoryAndWords = () => {
  const categoryIndex = Math.floor(Math.random() * categories.length);
  const category = categories[categoryIndex];
  
  // İki farklı rastgele indeks seç
  let normalIndex = Math.floor(Math.random() * category.words.length);
  let imposterIndex = Math.floor(Math.random() * category.words.length);
  
  while (imposterIndex === normalIndex) {
    imposterIndex = Math.floor(Math.random() * category.words.length);
  }

  return {
    categoryName: category.name,
    normal: category.words[normalIndex],
    imposter: category.words[imposterIndex]
  };
};
