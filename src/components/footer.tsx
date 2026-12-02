'use client';

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/language-context';
import './enterprise-footer.css';

function getJakartaTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export function Footer() {
  const { locale } = useLanguage();
  const isEn = locale === 'en';
  const currentYear = new Date().getFullYear();
  const [jakartaTime, setJakartaTime] = useState<string>(() => getJakartaTime());

  useEffect(() => {
    const update = () => setJakartaTime(getJakartaTime());
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  const playStoreUrl =
    import.meta.env.NEXT_PUBLIC_PLAYSTORE_URL ||
    import.meta.env.VITE_PLAYSTORE_URL ||
    'https://play.google.com/store/apps/details?id=com.responpintar.app';
  const appStoreUrl = import.meta.env.NEXT_PUBLIC_APPSTORE_URL || import.meta.env.VITE_APPSTORE_URL;
  const metaPartnerUrl = import.meta.env.NEXT_PUBLIC_META_PARTNER_URL || import.meta.env.VITE_META_PARTNER_URL;

  const handlePlayStoreClick = () => {
    if (typeof window !== 'undefined') {
      if ((window as any).dataLayer) {
        (window as any).dataLayer.push({ event: 'click_download_playstore' });
      } else if ((window as any).gtag) {
        (window as any).gtag('event', 'click_download_playstore');
      }
    }
  };

  return (
    <footer className="rp-footer">
      {/* 1. Status Bar */}
      <div className="rp-footer-status">
        <div className="rp-footer-container rp-footer-status-inner">
          <div className="rp-footer-status-op">
            <span className="rp-pulse-dot" aria-hidden="true" />
            <span>All Systems Operational</span>
          </div>
          <span>Orchestration Layer v2.4</span>
          <span>Jakarta · {jakartaTime} WIB</span>
        </div>
      </div>

      {/* 2. Main 12-Col Grid */}
      <div className="rp-footer-container rp-footer-main">
        {/* Brand (5 cols) */}
        <div className="rp-footer-brand">
          <Link to="/" className="rp-footer-brand-head">
            <div className="rp-footer-logo-box">
              <svg viewBox="0 0 32 32" style={{ width: '24px', height: '24px' }} fill="none" aria-hidden="true">
                <path
                  d="M6 5h20a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H14l-6 5v-5H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z"
                  stroke="var(--rp-jade)"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path d="M17.5 9 12 16h4l-1.5 5 5.5-7h-4l1.5-5Z" fill="var(--rp-jade)" />
              </svg>
            </div>
            <span className="rp-footer-brand-name">Respon Pintar</span>
          </Link>

          <p className="rp-footer-desc">
            {isEn ? (
              <>
                One dashboard for WhatsApp Business API, Instagram DM, Telegram, and Live Chat —{' '}
                <span style={{ fontStyle: 'italic', color: 'var(--rp-heading)' }}>
                  with your customer service team moving in sync.
                </span>
              </>
            ) : (
              <>
                Satu dasbor untuk WhatsApp Business API, Instagram DM, Telegram, dan Live Chat —{' '}
                <span style={{ fontStyle: 'italic', color: 'var(--rp-heading)' }}>
                  dengan tim CS yang bergerak serempak.
                </span>
              </>
            )}
          </p>

          {/* Official Badges Row */}
          <div className="rp-footer-badges">
            <a
              href={playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rp-footer-badge-link"
              aria-label={isEn ? 'Get ResPin on Google Play' : 'Dapatkan ResPin di Google Play'}
              onClick={handlePlayStoreClick}
            >
              <img
                src="/badges/google-play.svg"
                alt={isEn ? 'Get it on Google Play' : 'Dapatkan di Google Play'}
                className="rp-footer-badge-img"
                width={122}
                height={34}
                loading="lazy"
              />
            </a>

            {appStoreUrl ? (
              <a
                href={appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rp-footer-badge-link"
                aria-label={isEn ? 'Download on the App Store' : 'Unduh di App Store'}
              >
                <img
                  src="/badges/app-store.svg"
                  alt={isEn ? 'Download on the App Store' : 'Unduh di App Store'}
                  className="rp-footer-badge-img"
                  width={116}
                  height={34}
                  loading="lazy"
                />
              </a>
            ) : (
              <div className="rp-footer-badge-soon-wrap">
                <div className="rp-footer-badge-soon" aria-disabled="true">
                  <img
                    src="/badges/app-store.svg"
                    alt={isEn ? 'Download on the App Store (Coming soon)' : 'Unduh di App Store (Segera hadir)'}
                    className="rp-footer-badge-img"
                    width={116}
                    height={34}
                    loading="lazy"
                  />
                </div>
                <span className="rp-footer-badge-soon-label">
                  {isEn ? 'Coming soon' : 'Segera hadir'}
                </span>
              </div>
            )}

            {metaPartnerUrl ? (
              <a
                href={metaPartnerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rp-footer-badge-link"
                aria-label="Meta Tech Provider"
              >
                <img
                  src="/badges/meta-tech-provider.svg"
                  alt="Meta Tech Provider"
                  className="rp-footer-badge-img"
                  width={122}
                  height={34}
                  loading="lazy"
                />
              </a>
            ) : (
              <div className="rp-footer-badge-link" style={{ cursor: 'default' }}>
                <img
                  src="/badges/meta-tech-provider.svg"
                  alt="Meta Tech Provider"
                  className="rp-footer-badge-img"
                  width={122}
                  height={34}
                  loading="lazy"
                />
              </div>
            )}
          </div>
        </div>

        {/* 3 Link Columns (7 cols on desktop, 2 cols on mobile) */}
        <div className="rp-footer-links-wrap">
          <div>
            <p className="rp-footer-col-title">{isEn ? 'Product' : 'Produk'}</p>
            <ul className="rp-footer-list">
              <li>
                <a href="/#features" className="rp-footer-link">Omnichannel Inbox</a>
              </li>
              <li>
                <a href="/#use-cases" className="rp-footer-link">Industry Blueprints</a>
              </li>
              <li>
                <a href="/#pricing" className="rp-footer-link">Pricing Plans</a>
              </li>
              <li>
                <a
                  href="https://api.responpintar.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rp-footer-link"
                >
                  API &amp; Webhook Docs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="rp-footer-col-title">{isEn ? 'Company' : 'Perusahaan'}</p>
            <ul className="rp-footer-list">
              <li>
                <Link to="/about" className="rp-footer-link">
                  {isEn ? 'About Us' : 'Tentang Kami'}
                </Link>
              </li>
              <li>
                <Link to="/blog" className="rp-footer-link">Engineering Blog</Link>
              </li>
              <li>
                <Link to="/privacy" className="rp-footer-link">
                  {isEn ? 'Privacy Policy' : 'Kebijakan Privasi'}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="rp-footer-link">
                  {isEn ? 'Terms of Service' : 'Syarat & Ketentuan'}
                </Link>
              </li>
              <li>
                <Link to="/delete-account" className="rp-footer-link-dim">
                  {isEn ? 'Delete Account' : 'Hapus Akun'}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="rp-footer-col-title">Direct Dispatch</p>
            <ul className="rp-footer-list">
              <li>
                <a href="mailto:support@responpintar.com" className="rp-footer-link">
                  support@responpintar.com
                </a>
              </li>
              <li>
                <a href="tel:+6282189885080" className="rp-footer-link">
                  +62 821-8988-5080
                </a>
              </li>
              <li className="rp-footer-address">
                Plaza Aminta 5th Fl/504, South Jakarta 12310
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 3. Bottom Bar */}
      <div className="rp-footer-bottom">
        <div className="rp-footer-container rp-footer-bottom-inner">
          <p className="m-0">&copy; {currentYear} Respon Pintar Indonesia</p>
          <div className="rp-footer-socials">
            <a
              href="https://www.linkedin.com/company/109874968/"
              target="_blank"
              rel="noopener noreferrer"
              className="rp-footer-social-link"
            >
              LinkedIn
            </a>
            <a href="#" className="rp-footer-social-link">X</a>
            <a
              href="https://www.instagram.com/responpintar"
              target="_blank"
              rel="noopener noreferrer"
              className="rp-footer-social-link"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61579004443551"
              target="_blank"
              rel="noopener noreferrer"
              className="rp-footer-social-link"
            >
              Facebook
            </a>
            <a href="#" className="rp-footer-social-link">YouTube</a>
          </div>
        </div>
      </div>

      {/* 4. Giant Outline Wordmark */}
      <div className="rp-footer-wordmark-wrap" aria-hidden="true">
        <span className="rp-footer-wordmark">
          Respon <span className="rp-footer-wordmark-accent">Pintar</span>
        </span>
      </div>
    </footer>
  );
}
