# The American Chronicle

Amerikan tarihini anlatan, İngilizce ve Türkçe interaktif zaman çizelgesi.
Kurulum veya derleme gerektirmez: `index.html` dosyasına çift tıklayınca da çalışır.

## GitHub Pages'i açma

1. **Settings > General** sayfasının en altında deponun **Public** olduğunu kontrol et (ücretsiz hesapta şart).
2. **Settings > Pages** bölümüne gir.
3. **Source:** `Deploy from a branch`
4. **Branch:** `main`, klasör: `/ (root)`, sonra **Save**.
5. 1-10 dakika bekle, sayfayı yenile ve **Visit site** düğmesine bas.

Adres: `https://KULLANICI-ADI.github.io/DEPO-ADI/`

### Açılmıyorsa

| Belirti | Çözüm |
| --- | --- |
| 404 | `index.html` deponun ilk sayfasında görünmeli, bir klasörün veya zip'in içinde olmamalı. |
| 404 | Yukarıdaki ayarları ve adresin sonundaki depo adını kontrol et. |
| Pages bölümünde "Upgrade" yazıyor | Depo gizli. Public yap. |
| Hiç yayınlanmıyor | GitHub hesabının e-postası doğrulanmış olmalı. **Actions** sekmesinde kırmızı hata var mı bak. |
| Eski hâli görünüyor | 10 dakika bekle, `Ctrl + F5` yap. |
| "Desktop computers only" yazıyor | Site çalışıyor. Telefonda ve dar pencerede bilerek gizleniyor. |

## Klasörler

```
index.html              Sayfa iskeleti ve dosya listesi
assets/css/             Görünüm (renkler: base.css)
assets/images/          Görseller
js/config.js            Yıllar ve genel ayarlar
js/models/              MODEL: veriler (olaylar, çeviriler) ve hesaplar
js/views/               VIEW: ekrana basılan HTML
js/controllers/         CONTROLLER: tıklama, sürükleme, sayfa geçişi
CLAUDE.md               Claude için proje kuralları
```
