/* Genel ayarlar. AC, bütün dosyaların paylaştığı tek ortak nesnedir. */
window.AC = {
  translations: {},   // js/models/translations/ doldurur
  events: [],         // js/models/events/ doldurur
  config: {
    defaultLang: "en",
    start: 1450,      // çizelgenin ilk yılı
    end: 2000,        // çizelgenin son yılı
    limit: 1891,      // bu yıldan sonrası kilitli
    pxPerYear: 11,
    padding: 140,
    startAt: 1775,    // sayfa açılınca gösterilen yıl
    eraYears: [1450, 1607, 1763, 1789, 1861, 1877]  // adları translations içindeki "eras"
  }
};
