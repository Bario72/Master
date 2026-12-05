import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { SITE } from '../config/site.js';
import { trackPhoneClick } from '../utils/tracking.js';
import { CallButton, WhatsAppButton } from './CtaButtons.jsx';

const NAV = [
  { to: '/', label: 'Ana Sayfa', end: true },
  { to: '/hizmetler', label: 'Hizmetlerimiz' },
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/iletisim', label: 'İletişim' },
];

/**
 * Üst menü.
 * Mobil:  [menü tuşu]   MASTER (kırmızı, ortada)   [ara tuşu]
 * Masaüstü: üst satırda ortalanmış kırmızı marka + telefon, alt satırda menü.
 *
 * Mobil menü bilinçli olarak <header>'ın DIŞINDA render edilir: header'daki
 * blur/transform gibi özellikler position:fixed öğeleri header'a hapsedip
 * menünün kaymasına ve içeriğin üstüne binmesine yol açıyordu.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Rota değişince mobil menüyü kapat
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Menü açıkken arka plan kaymasını kilitle, Esc ile kapat
  useEffect(() => {
    const root = document.documentElement;
    if (open) root.classList.add('menu-open');
    else root.classList.remove('menu-open');

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      root.classList.remove('menu-open');
    };
  }, [open]);

  // Ekran masaüstü genişliğine çıkarsa menüyü kapat
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>

          <p className="header-location">
            <MapPin size={16} aria-hidden="true" />
            {SITE.city} geneli yerinde hizmet
          </p>

          <Link to="/" className="brand" aria-label={`${SITE.name} ana sayfa`}>
            <span className="brand-main">Master</span>{' '}
            <span className="brand-sub">Halı&amp;Koltuk Yıkama</span>
          </Link>

          <div className="header-actions">
            <a
              href={SITE.phoneHref}
              className="header-phone"
              onClick={() => trackPhoneClick('header')}
              aria-label={`Telefonla ara: ${SITE.phoneDisplay}`}
            >
              <span className="header-phone-icon" aria-hidden="true">
                <Phone size={17} />
              </span>
              <span className="header-phone-text">
                <small>Hemen Arayın</small>
                <strong>{SITE.phoneDisplay}</strong>
              </span>
            </a>
          </div>
        </div>

        <nav className="main-nav" aria-label="Ana menü">
          <div className="container main-nav-inner">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      <div
        className={`mobile-menu-backdrop ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        inert={open ? undefined : ''}
      >
        <nav aria-label="Mobil menü" className="mobile-nav">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `mobile-link ${isActive ? 'is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <div className="mobile-menu-ctas">
            <CallButton location="header" size="lg" showNumber />
            <WhatsAppButton location="header" size="lg" />
          </div>
          <p className="mobile-menu-address">
            <MapPin size={16} aria-hidden="true" />
            {SITE.address}
          </p>
        </div>
      </div>
    </>
  );
}
