'use client';

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useChatbotDemoModal } from '../context/chatbot-demo-context';
import { useTheme } from '../context/theme-context';
import './hero-architectural.css';

interface NavbarProps {
  theme?: 'light' | 'dark';
  toggleTheme?: () => void;
}

export function Navbar(props: NavbarProps = {}) {
  const { openModal } = useChatbotDemoModal();
  const themeCtx = useTheme();
  const activeTheme = props.theme ?? themeCtx.theme;
  const handleToggleTheme = props.toggleTheme ?? themeCtx.toggleTheme;
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = activeTheme === 'dark';

  return (
    <header className="rp-nav-header">
      <nav id="nav" className="rp-nav-capsule" aria-label="Navigasi utama">
        {/* Brand */}
        <Link to="/" className="rp-nav-brand">
          <svg viewBox="0 0 32 32" style={{ width: '32px', height: '32px' }} fill="none" aria-hidden="true">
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
          <a href="/#features" className="rp-nav-link">Fitur</a>
          <a href="/#use-cases" className="rp-nav-link">Use Cases</a>
          <a href="/#pricing" className="rp-nav-link">Harga</a>
          <button type="button" onClick={openModal} className="rp-nav-link">
            <span>Coba Demo</span>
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            title={isDark ? 'Mode terang' : 'Mode gelap'}
            aria-pressed={isDark}
            className="rp-theme-toggle"
          >
            {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>

          <a
            href="https://crm.responpintar.com/auth/login"
            target="_blank"
            rel="noopener noreferrer"
            className="rp-nav-cta"
          >
            <span>Mulai sekarang</span>
            <span className="rp-nav-cta-circle" aria-hidden="true">&rarr;</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="rp-mobile-menu"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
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
            Fitur
          </a>
          <a href="/#use-cases" onClick={() => setMobileOpen(false)} className="rp-nav-link">
            Use Cases
          </a>
          <a href="/#pricing" onClick={() => setMobileOpen(false)} className="rp-nav-link">
            Harga
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openModal();
            }}
            className="rp-nav-link"
          >
            <span>Coba Demo</span>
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
            onClick={handleToggleTheme}
            className="rp-nav-link rp-nav-mobile-theme"
          >
            {isDark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
            <span>{isDark ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}</span>
          </button>
        </div>
      )}
    </header>
  );
}
