/* Kilitli (yakında) olaylar: [yıl, kartın yüksekliği, İngilizce ad, Türkçe ad]
   Bir olayı açarken: buradaki satırını sil, yerine kendi dosyasını ekle (bkz. CLAUDE.md). */
[
  [1492,112,"Columbus Reaches the Americas","Kolomb Amerika'ya Ulaşır"],
  [1607,285,"Founding of Jamestown","Jamestown'ın Kuruluşu"],
  [1776,285,"Declaration of Independence","Bağımsızlık Bildirgesi"],
  [1787,25,"The U.S. Constitution","ABD Anayasası"],
  [1803,285,"Louisiana Purchase","Louisiana'nın Satın Alınması"],
  [1861,112,"The Civil War Begins","İç Savaş Başlıyor"],
  [1917,112,"U.S. Enters World War I","ABD I. Dünya Savaşı'na Girer"],
  [1929,285,"Wall Street Crash","Wall Street Çöküşü"],
  [1941,52,"Attack on Pearl Harbor","Pearl Harbor Saldırısı"],
  [1969,285,"Apollo 11 Moon Landing","Apollo 11 Ay'a İniş"]
].forEach(([year, row, en, tr]) => AC.events.push({
  id: "e" + year, open: false, year, row,
  title: {en, tr}, date: {en: String(year), tr: String(year)}
}));
