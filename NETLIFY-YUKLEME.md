# Netlify'a yükleme — Master Halı&Koltuk Yıkama

> ÖNEMLİ: Bu proje klasörünü olduğu gibi Netlify'a sürüklemeyin — site beyaz sayfa açar.
> Netlify'a ya **derlenmiş `dist` klasörü** yüklenir ya da proje **Git ile bağlanır**.

## Yol 1 — Sürükle-bırak (en hızlı)

Bu klasörde bir terminal açın (VS Code: Terminal > New Terminal) ve:

```bash
npm install
npm run build
```

Oluşan **`dist`** klasörünü https://app.netlify.com/drop sayfasına sürükleyin.

Domain'iniz belliyse derlerken verin (sitemap.xml ve Google etiketleri bu adresle oluşur):

```bash
# Windows PowerShell
$env:SITE_URL="https://www.alanadiniz.com"; npm run build
```

## Yol 2 — GitHub ile (önerilen; her değişiklikte otomatik yayın)

1. Projeyi GitHub'a yükleyin (`node_modules` ve `dist` hariç).
2. Netlify > Add new site > Import an existing project > GitHub reposunu seçin.
3. Ayarlar `netlify.toml` dosyasından otomatik gelir (build: `npm run build`, publish: `dist`).
   Netlify yayın adresini kendisi verir; sitemap ve canonical etiketleri otomatik dolar.

## Yayından sonra

- `src/config/site.js` → `gtmId` alanına Google Tag Manager ID'nizi yazın (Ads dönüşüm takibi).
- Özel domain bağladıysanız siteyi bir kez yeniden derleyin/yayınlayın.
- Google Search Console'a `https://alanadiniz/sitemap.xml` adresini ekleyin.
