/* Gombo Group — Ekibimiz verisi
   Her kişi için: group, name, role_tr, role_en, email, photo (isteğe bağlı: place_tr, place_en)
   photo: img/ekip/ klasöründeki dosya adı (ör. "emin-kus.jpg"). Fotoğraf yoksa baş harfler görünür.
   Kişiler listede yazıldığı sırayla gösterilir. İsmi boş olanlar sitede görünmez. */

var TEAM_GROUPS = [
  { id: 'kurucu',    tr: 'Kurucumuz',  en: 'Our founder' },
  { id: 'yonetim',   tr: 'Türkiye',    en: 'Türkiye' },
  { id: 'endonezya', tr: 'Endonezya',  en: 'Indonesia' },
  { id: 'uganda',    tr: 'Uganda',     en: 'Uganda' }
];

var TEAM = [
  /* --- Kurucu --- */
  { group: 'kurucu', name: 'Mehmet Kuş', role_tr: 'Kurucu', role_en: 'Founder', place_tr: '1958, Bala, Ankara', place_en: '1958, Bala, Ankara', photo: 'mehmet-kus.jpg' },

  /* --- Türkiye --- */
  { group: 'yonetim', name: 'Emin Kuş',     role_tr: 'Genel Müdür', role_en: 'General Manager', email: 'emin@gombogroup.com', photo: 'emin-kus.jpg' },
  { group: 'yonetim', name: 'Bahadır Kuş',  role_tr: 'Üretim ve Mühendislik Direktörü', role_en: 'Production & Engineering Director', email: 'bahadir@gombogroup.com', photo: 'bahadir-kus.jpg' },

  /* --- Endonezya --- */
  { group: 'endonezya', name: 'Servet Kuş', role_tr: 'Endonezya Operasyon Müdürü', role_en: 'Operations Manager, Indonesia', email: 'servet@gombogroup.com', photo: 'servet-kus.jpg' },
  { group: 'endonezya', name: 'İsa Mert Kuş', role_tr: 'Paketleme ve Üretim Geliştirme', role_en: 'Packaging & Production Development', email: 'isa@gombogroup.com', photo: 'isa-mert-kus.jpg' },

  /* --- Uganda --- */
  { group: 'uganda', name: 'Emwodu Brian',    role_tr: 'Uganda Genel Müdürü', role_en: 'General Manager, Uganda', email: 'emwodu@gombogroup.com', photo: 'emwodu-brian.jpg' },
  { group: 'uganda', name: 'Alionzi Robert',  role_tr: 'Üretim Sorumlusu', role_en: 'Production Manager', email: 'alionzi@gombogroup.com', photo: 'alionzi-robert.jpg' },
  { group: 'uganda', name: 'Enima Robert',    role_tr: 'Lojistik Sorumlusu', role_en: 'Logistics Manager', email: 'enima@gombogroup.com', photo: 'enima-robert.jpg' },
  { group: 'uganda', name: 'Aliku Gilbert',   role_tr: 'Kalite Kontrol Sorumlusu', role_en: 'Quality Control Manager', email: 'aliku@gombogroup.com', photo: 'aliku-gilbert.jpg' },
  { group: 'uganda', name: 'Oniku Mavin',     role_tr: 'Depo Sorumlusu', role_en: 'Warehouse Manager', email: 'oniku@gombogroup.com', photo: 'oniku-mavin.jpg' },
  { group: 'uganda', name: 'Odipiyo Romulus', role_tr: 'Tesis Sorumlusu', role_en: 'Facility Supervisor', email: 'odipiyo@gombogroup.com', photo: 'odipiyo-romulus.jpg' }

  /* --- Türkiye (Akyurt depo, satış vb.) — eklenecek --- */
];
