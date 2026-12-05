// Tek merkezden yönetilen site bilgileri.
// Telefon, WhatsApp, adres veya domain değişirse YALNIZCA bu dosyayı güncelleyin.

export const SITE = {
  name: 'Master Halı&Koltuk Yıkama',
  shortName: 'Master',
  tagline: 'Halı&Koltuk Yıkama',
  city: 'Batman',

  // Boş bırakılabilir: site, yayınlandığı adresi (Netlify alan adı veya özel domain)
  // otomatik kullanır. Sabitlemek isterseniz 'https://www.ornek.com' gibi yazın.
  url: '',

  phoneDisplay: '0553 855 16 72',
  phoneHref: 'tel:+905538551672',
  phoneSchema: '+905538551672',

  whatsappNumber: '905538551672',
  whatsappMessage:
    'Merhaba, Master Halı&Koltuk Yıkama hizmetleriniz hakkında bilgi almak istiyorum.',

  address: 'Mezopotamya Cd. 2, 72060 Batman Merkez',
  // Yapılandırılmış adres (schema.org / Google için)
  addressStreet: 'Mezopotamya Cd. 2',
  addressPostalCode: '72060',
  addressLocality: 'Merkez',
  addressRegion: 'Batman',
  // Google Maps embed için adres sorgusu
  mapsQuery: 'Mezopotamya Cd. 2, 72060 Batman Merkez',

  // GOOGLE TAG MANAGER: Container ID'nizi buraya yazın (örn. 'GTM-XXXXXXX').
  // Boş bırakılırsa GTM yüklenmez; event'ler yine window.dataLayer'a yazılır.
  gtmId: '',
};

/** Sitenin yayın adresi (sonunda / olmadan). */
export function getSiteUrl() {
  if (SITE.url) return SITE.url.replace(/\/+$/, '');
  return typeof window !== 'undefined' ? window.location.origin : '';
}

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
  SITE.whatsappMessage
)}`;

export function serviceWhatsAppUrl(serviceTitle) {
  const msg = `Merhaba, Master Halı&Koltuk Yıkama ${serviceTitle} hizmetiniz hakkında bilgi almak istiyorum.`;
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
