'use client';

import React, { useState, useRef } from 'react';
import { useChatbotDemoModal } from '../context/chatbot-demo-context';
import { useLanguage } from '../context/language-context';
import { HeroMockup3D } from './hero/HeroMockup3D';
import './hero-architectural.css';

export function HeroSection() {
  const { openModal } = useChatbotDemoModal();
  const { locale } = useLanguage();
  const isEn = locale === 'en';
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 3, y: -6 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024 || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({ x: 3 - normY * 6, y: -6 + normX * 6 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 3, y: -6 });
  };

  return (
    <section className="rp-hero-section">
      {/* Latar: radial jade kanan atas, biru samar kiri bawah, grid 88px, grain */}
      <div aria-hidden="true" className="rp-hero-atmosphere">
        <div className="rp-hero-aurora-tr" />
        <div className="rp-hero-aurora-bl" />
        <div className="rp-hero-grid-bg" />
        <div className="rp-hero-grain" />
      </div>

      <div className="rp-hero-container">
        {/* KIRI: Pesan Utama */}
        <div className="rp-hero-left">
          <a href="#features" className="rp-hero-badge">
            <span className="rp-hero-badge-pill">
              <span className="rp-hero-ping-wrap" aria-hidden="true">
                <span className="rp-hero-ping-ring" />
                <span className="rp-hero-ping-dot" />
              </span>
              Live sync
            </span>
            <span>{isEn ? 'Omnichannel platform' : 'Platform omnichannel'} &rarr;</span>
          </a>

          <h1 className="rp-hero-h1">
            {isEn ? 'One inbox.' : 'Satu inbox.'}
            <br />
            {isEn ? 'Every ' : 'Semua '}
            <span className="rp-hero-h1-accent">
              {isEn ? 'conversation.' : 'percakapan.'}
            </span>
          </h1>

          <p className="rp-hero-desc">
            {isEn
              ? 'WhatsApp Business, Instagram DM, Telegram, and Live Chat unified in one central system. Faster replies, automated CS delegation, higher conversions.'
              : 'WhatsApp Business, Instagram DM, Telegram, dan Live Chat dalam satu sistem terpusat. Respon lebih cepat, delegasi tim CS otomatis, konversi naik.'}
          </p>

          {/* 2 Tombol Pill */}
          <div className="rp-hero-actions">
            <a
              href="https://crm.responpintar.com/auth/login"
              target="_blank"
              rel="noopener noreferrer"
              className="rp-hero-btn-primary"
            >
              <span>{isEn ? 'Get started' : 'Mulai sekarang'}</span>
              <span className="rp-hero-btn-circle-dark" aria-hidden="true">&rarr;</span>
            </a>

            <button
              type="button"
              onClick={openModal}
              className="rp-hero-btn-secondary"
            >
              <span className="rp-hero-btn-circle-outline" aria-hidden="true">
                <svg viewBox="0 0 12 12" style={{ width: '12px', height: '12px', marginLeft: '2px' }} fill="currentColor">
                  <path d="M2 1.5v9l8-4.5z" />
                </svg>
              </span>
              <span>{isEn ? 'Try demo' : 'Coba demo'}</span>
            </button>
          </div>

          {/* Statistik 3 Kolom */}
          <dl className="rp-hero-stats">
            <div className="rp-hero-stat">
              <dd className="rp-hero-stat-val">
                100<span style={{ color: 'var(--rp-jade)' }}>%</span>
              </dd>
              <dt className="rp-hero-stat-label">
                {isEn ? 'Synced channels' : 'Kanal tersinkron'}
              </dt>
            </div>

            <div className="rp-hero-stat">
              <dd className="rp-hero-stat-val">
                <span style={{ color: 'var(--rp-muted)' }}>&lt;</span>45
                <span style={{ color: 'var(--rp-jade)' }}>s</span>
              </dd>
              <dt className="rp-hero-stat-label">
                {isEn ? 'First response' : 'Balasan pertama'}
              </dt>
            </div>

            <div className="rp-hero-stat">
              <dd className="rp-hero-stat-val">
                99.98<span style={{ color: 'var(--rp-jade)' }}>%</span>
              </dd>
              <dt className="rp-hero-stat-label">
                {isEn ? 'System uptime' : 'Uptime sistem'}
              </dt>
            </div>
          </dl>
        </div>

        {/* KANAN: Mockup Produk 3D Interaktif */}
        <div className="rp-hero-right">
          <HeroMockup3D />
        </div>
      </div>
    </section>
  );
}
