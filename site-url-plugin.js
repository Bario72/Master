// Yayın adresini (domain) derleme sırasında yerleştiren küçük Vite eklentisi.
//
// Netlify derlerken URL ortam değişkenini otomatik verir (ör. https://master-hali.netlify.app
// ya da bağladığınız özel domain). Kendi bilgisayarınızda derliyorsanız adresi
// SITE_URL ile verebilirsiniz:  SITE_URL=https://www.ornek.com npm run build
//
// Adres biliniyorsa: index.html, sitemap.xml ve robots.txt içindeki __SITE_URL__ yerine yazılır.
// Adres bilinmiyorsa: yanlış/sahte adres yayına çıkmasın diye bu satırlar ve sitemap çıkarılır.

import fs from 'node:fs';
import path from 'node:path';

const PLACEHOLDER = '__SITE_URL__';

export function resolveSiteUrl(env = process.env) {
  return (env.SITE_URL || env.URL || '').trim().replace(/\/+$/, '');
}

export function applySiteUrl(text, siteUrl) {
  if (siteUrl) return text.split(PLACEHOLDER).join(siteUrl);
  // Adres yoksa yer tutucu içeren satırları tamamen kaldır
  return text
    .split('\n')
    .filter((line) => !line.includes(PLACEHOLDER))
    .join('\n');
}

export default function siteUrlPlugin() {
  const siteUrl = resolveSiteUrl();
  let outDir = 'dist';

  return {
    name: 'site-url',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      return applySiteUrl(html, siteUrl);
    },
    closeBundle() {
      const sitemap = path.join(outDir, 'sitemap.xml');
      const robots = path.join(outDir, 'robots.txt');
      if (fs.existsSync(sitemap)) {
        if (siteUrl) fs.writeFileSync(sitemap, applySiteUrl(fs.readFileSync(sitemap, 'utf8'), siteUrl));
        else fs.rmSync(sitemap);
      }
      if (fs.existsSync(robots)) {
        fs.writeFileSync(robots, applySiteUrl(fs.readFileSync(robots, 'utf8'), siteUrl));
      }
      // eslint-disable-next-line no-console
      console.log(siteUrl ? `[site-url] Yayın adresi: ${siteUrl}` : '[site-url] Yayın adresi verilmedi; sitemap atlandı.');
    },
  };
}
