'use client';

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { useChatbotDemoModal } from '../context/chatbot-demo-context';
import { useTheme } from '../context/theme-context';
import { useLanguage } from '../context/language-context';
import './hero-architectural.css';

interface NavbarProps {
  theme?: 'light' | 'dark';
  toggleTheme?: () => void;
}

export function Navbar(props: NavbarProps = {}) {
  const { openModal } = useChatbotDemoModal();
  const themeCtx = useTheme();
  const { locale, toggleLocale } = useLanguage();
  const activeTheme = props.theme ?? themeCtx.theme;
  const handleToggleTheme = props.toggleTheme ?? themeCtx.toggleTheme;
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = activeTheme === 'dark';
  const isEn = locale === 'en';

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const copy = {
    navLabel: isEn ? 'Main navigation' : 'Navigasi utama',
    features: isEn ? 'Features' : 'Fitur',
    useCases: 'Use Cases',
    pricing: isEn ? 'Pricing' : 'Harga',
    tryDemo: isEn ? 'Try Demo' : 'Coba Demo',
    cta: isEn ? 'Get started' : 'Mulai sekarang',
    openMenu: isEn ? 'Open menu' : 'Buka menu',
    closeMenu: isEn ? 'Close menu' : 'Tutup menu',
    themeLabel: isDark
      ? isEn
        ? 'Switch to light mode'
        : 'Ganti ke mode terang'
      : isEn
        ? 'Switch to dark mode'
        : 'Ganti ke mode gelap',
    themeTitle: isDark
      ? isEn
        ? 'Light mode'
        : 'Mode terang'
      : isEn
        ? 'Dark mode'
        : 'Mode gelap',
    mobileThemeText: isDark
      ? isEn
        ? 'Switch to Light Mode'
        : 'Ganti ke Mode Terang'
      : isEn
        ? 'Switch to Dark Mode'
        : 'Ganti ke Mode Gelap',
    langLabel: isEn ? 'Switch language to Bahasa Indonesia' : 'Ganti bahasa ke English',
    langTitle: isEn ? 'Bahasa Indonesia' : 'English',
    mobileLangText: isEn ? 'Bahasa: Indonesia (ID)' : 'Language: English (EN)',
  };

  return (
    <header className="rp-nav-header">
      <nav id="nav" className="rp-nav-capsule" aria-label={copy.navLabel}>
        {/* Brand */}
        <Link to="/" className="rp-nav-brand">
          <svg viewBox="0 0 32 32" className="rp-nav-brand-icon" fill="none" aria-hidden="true">
            <path
              d="M6 5h20a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H14l-6 5v-5H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z"
              stroke="var(--rp-jade)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M17.5 9 12 16h4l-1.5 5 5.5-7h-4l1.5-5Z" fill="var(--rp-jade)" />
          </svg>
          <span className="rp-nav-brand-text">
            Respon <span className="rp-nav-brand-accent">Pintar</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="rp-nav-links">
          <a href="/#features" className="rp-nav-link">{copy.features}</a>
          <a href="/#use-cases" className="rp-nav-link">{copy.useCases}</a>
          <a href="/#pricing" className="rp-nav-link">{copy.pricing}</a>
          <button type="button" onClick={openModal} className="rp-nav-link">
            <span>{copy.tryDemo}</span>
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '9999px',
                backgroundColor: 'var(--rp-jade)',
              }}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Right Actions */}
        <div className="rp-nav-actions">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={copy.langLabel}
            title={copy.langTitle}
            className="rp-lang-toggle"
          >
            <Globe size={14} aria-hidden="true" />
            <span>{isEn ? 'EN' : 'ID'}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={copy.themeLabel}
            title={copy.themeTitle}
            aria-pressed={isDark}
            className="rp-theme-toggle"
          >
            {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>

          <a
            href="https://crm.responpintar.com/auth/login"
            target="_blank"
            rel="noopener noreferrer"
            className="rp-nav-cta rp-nav-cta-desktop"
          >
            <span>{copy.cta}</span>
            <span className="rp-nav-cta-circle" aria-hidden="true">&rarr;</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="rp-mobile-menu"
            aria-label={mobileOpen ? copy.closeMenu : copy.openMenu}
            className="rp-nav-mobile-btn"
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div id="rp-mobile-menu" className="rp-nav-mobile-drawer">
          <a href="/#features" onClick={() => setMobileOpen(false)} className="rp-nav-link">
            {copy.features}
          </a>
          <a href="/#use-cases" onClick={() => setMobileOpen(false)} className="rp-nav-link">
            {copy.useCases}
          </a>
          <a href="/#pricing" onClick={() => setMobileOpen(false)} className="rp-nav-link">
            {copy.pricing}
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openModal();
            }}
            className="rp-nav-link"
          >
            <span>{copy.tryDemo}</span>
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '9999px',
                backgroundColor: 'var(--rp-jade)',
              }}
              aria-hidden="true"
            />
          </button>
          <div className="rp-nav-mobile-divider" />
          <button
            type="button"
            onClick={toggleLocale}
            className="rp-nav-link rp-nav-mobile-theme"
          >
            <Globe size={15} aria-hidden="true" />
            <span>{copy.mobileLangText}</span>
          </button>
          <button
            type="button"
            onClick={handleToggleTheme}
            className="rp-nav-link rp-nav-mobile-theme"
          >
            {isDark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
            <span>{copy.mobileThemeText}</span>
          </button>
          <a
            href="https://crm.responpintar.com/auth/login"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="rp-nav-cta rp-nav-mobile-cta"
          >
            <span>{copy.cta}</span>
            <span className="rp-nav-cta-circle" aria-hidden="true">&rarr;</span>
          </a>
        </div>
      )}
    </header>
  );
}
