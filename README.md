# Terra Atölye – El Yapımı Seramik Atölyesi Web Sitesi

TBL303 Web Tasarımı dersi projesi. Hazır responsive şablon üzerine kurulmuş, el yapımı seramik ürünleri ve çömlek kursları sunan bir atölyenin web sitesidir.

- **Tasarım:** Feyza Atilla (241307067)
- **Şablon:** [ClayHaven – TemplatesJungle](https://templatesjungle.gumroad.com/l/clayhaven-ceramic-and-pottery-shop-bootstrap-html-website-template) (Bootstrap 5)
- **Kullanılan kütüphaneler:** Bootstrap 5, Swiper (slider), Chart.js (grafikler)

## Sayfalar

| Bölüm | Dosya |
|---|---|
| Ana sayfa (slider, duyurular, birimler) | `index.html` |
| Hakkımızda, Misyon-Vizyon | `hakkimizda.html`, `misyon-vizyon.html` |
| Ürünlerimiz (3 kategori + 27 ürün detayı) | `urunler-*.html`, `urun-*.html` |
| Birimlerimiz (atölye, kurslar, mağaza) | `birim-*.html` |
| Tüm duyurular | `duyurular.html` |
| İstatistikler (grafikler) | `istatistikler.html` |
| İletişim (harita, şikayet/öneri formu) | `iletisim.html` |
| Yönetim paneli | `admin/giris.html` |

## Dosya yapısı

- `css/terra.css` – renk paleti ve şablon üzerindeki özelleştirmeler
- `js/duyurular.js` – duyuru verileri, listeleme ve modal
- `js/script.js` – tüm sayfalarda ortak kodlar
- `admin/` – yönetim paneli sayfaları (sunucu kodu yoktur, tasarım amaçlıdır)

Site tamamen statiktir; herhangi bir web sunucusunda (ör. GitHub Pages) doğrudan çalışır.
