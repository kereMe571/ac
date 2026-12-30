# The American Chronicle: proje kuralları

GitHub Pages'te yayınlanan statik site. Sahibi yazılımcı değil: basit anlat, Türkçe cevap ver.

## Bozulmaması gerekenler

- Yayın kaynağı `main` dalı, `/ (root)` klasörü. `index.html` ve `.nojekyll` kökte kalmalı.
- Derleme yok, npm yok, framework yok, sunucu kodu yok.
- Dosya yolları göreli olmalı: `assets/...` doğru, `/assets/...` yanlış (site `/depo-adı/` altında çalışır).
- Büyük/küçük harf önemli. Dosya adları küçük harf ve tireli olsun, Türkçe karakter içermesin.
- `import`/`export` kullanma. Dosyalar normal `<script>` ile yüklenir, böylece `index.html` çift tıklayınca da açılır.
- Yeni JS veya CSS dosyası mutlaka `index.html` içine eklenmeli. Sıra: config, models, views, controllers.
- Sayfa adresleri `#` ile çalışır (`#revere`, `#about`).

## Yapı (MVC)

Bütün dosyalar ortak `AC` nesnesini kullanır (`js/config.js` oluşturur).

- `js/models/`: veri ve hesap. HTML'e dokunmaz (tek istisna: olayların `panels.*.html` alanı).
  - `events/`: her olay ayrı dosya. `upcoming.js` kilitli olayları tutar.
  - `translations/`: arayüz metinleri, her dil ayrı dosya.
- `js/views/`: HTML üretir ve ekrana basar. Tıklama dinlemez.
- `js/controllers/`: kullanıcı hareketlerini dinler, model ile view'ı bağlar. `app-controller.js` başlangıç noktasıdır.
- `assets/css/`: her bölümün stili ayrı. Renk değişkenleri `base.css` içinde.

## Yeni olay ekleme

1. `js/models/events/revere.js` dosyasını örnek alıp `js/models/events/yeni-ad.js` oluştur.
2. `id` benzersiz olsun. `year` yatay yeri, `row` kartın yüksekliğini (px, yaklaşık 25-285) belirler. Süren olaylarda `end` bitiş yılıdır.
3. Görseli `assets/images/` içine koy, `art` alanına yolunu yaz. Çizim değil de gerçek görselse `artNote` metni yanlış kalır, onu da düzelt.
4. Metinde `[[panelAdı|yazı]]` yan paneli açar, `panelAdı` olayın `panels` alanında olmalı.
5. `index.html` içinde `revere.js` satırının yanına `<script>` satırını ekle.
6. Olay `upcoming.js` içinde varsa oradaki satırı sil.
7. `aboutText` çevirilerinde açık olayların sayısı yazıyor, güncelle.

1891 ve sonrası kilitlidir. Açmak için `js/config.js` içindeki `limit` değerini değiştir. Kilit simgelerinin yılları `home-view.js` içindeki `lockedArea` fonksiyonundadır.

## Yeni dil ekleme

`translations/en.js` dosyasını kopyalayıp çevir, `index.html` içine ekle. Olaylardaki `{en:..., tr:...}` alanlarına yeni dili ekle, eksik kalanlar İngilizce görünür. `trail.js` haritasındaki `lang==="tr"` metinlerini de güncelle.

## İçerik

- Tarihî bilgiyi güvenilir kaynakla doğrula, `sources` alanına ekle. Emin olmadığın tarih veya sayıyı uydurma.
- Her olay hem İngilizce hem Türkçe olmalı.

## Bitirince

Değişiklikler `main` dalına birleşmeden sitede görünmez. Başka dalda çalıştıysan kullanıcıya pull request'i **Merge** etmesini söyle.
