'use client';

import React from 'react';
import { MARQUEE_CLIENTS, type MarqueeClient } from '../config/clients-marquee';
import { Reveal } from './scroll-animations';
import { useLanguage } from '../context/language-context';
import './logo-marquee.css';

interface LogoStripProps {
  className?: string;
}

function MarqueeRow({
  items,
  direction,
  isTop = false,
}: {
  items: MarqueeClient[];
  direction: 'left' | 'right';
  isTop?: boolean;
}) {
  return (
    <div className={`rp-marquee-rail ${isTop ? 'rp-marquee-rail-top' : ''}`}>
      <div
        className={`rp-marquee-track ${
          direction === 'left' ? 'rp-marquee-track-left' : 'rp-marquee-track-right'
        }`}
      >
        {/* Set 1 (utama) */}
        {items.map((client) => (
          <div key={`a-${client.name}`} className="rp-marquee-cell" title={client.name}>
            <img
              src={client.src}
              alt={client.alt}
              loading="lazy"
              decoding="async"
              className="rp-marquee-img"
            />
          </div>
        ))}

        {/* Set 2 (duplikasi untuk loop mulus -50%, disembunyikan dari screen reader) */}
        {items.map((client) => (
          <div
            key={`b-${client.name}`}
            className="rp-marquee-cell"
            aria-hidden="true"
            title={client.name}
          >
            <img
              src={client.src}
              alt=""
              loading="lazy"
              decoding="async"
              className="rp-marquee-img"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function LogoStrip({ className = '' }: LogoStripProps) {
  const { locale } = useLanguage();
  const isEn = locale === 'en';
  const half = Math.ceil(MARQUEE_CLIENTS.length / 2);
  const row1 = MARQUEE_CLIENTS.slice(0, half);
  const row2 = MARQUEE_CLIENTS.slice(half);

  return (
    <section
      aria-label={isEn ? 'Clients and Partners' : 'Klien dan Partner'}
      className={`rp-clients-section ${className}`}
    >
      {/* Atmosfer: radial jade kanan atas + grid 88px + grain */}
      <div aria-hidden="true" className="rp-clients-atmosphere">
        <div className="rp-clients-aurora-tr" />
        <div className="rp-clients-grid-bg" />
        <div className="rp-clients-grain" />
      </div>

      {/* Header */}
      <div className="rp-clients-container">
        <header className="rp-clients-header">
          <div className="rp-clients-header-left">
            <Reveal variant="fade" duration={0.65}>
              <div className="rp-clients-eyebrow">
                <span className="rp-clients-eyebrow-line" aria-hidden="true" />
                <span>{isEn ? 'Clients & Partners' : 'Klien & Partner'}</span>
              </div>
            </Reveal>

            <Reveal variant="slide-up" delay={0.08} duration={0.75}>
              <h2 className="rp-clients-title">
                {isEn ? 'Trusted by teams' : 'Dipercaya mereka'}
                <br />
                <span className="rp-clients-title-accent">
                  {isEn ? 'who can’t afford to wait.' : 'yang tak boleh lambat.'}
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal variant="slide-up" delay={0.16} duration={0.75} className="rp-clients-header-desc">
            <p className="m-0">
              {isEn
                ? 'From property developers and logistics leaders to state-owned enterprises — every day they entrust thousands of customer conversations to Respon Pintar.'
                : 'Dari pengembang properti, logistik, hingga BUMN — setiap hari mereka menyerahkan ribuan percakapan pelanggannya kepada Respon Pintar.'}
            </p>
          </Reveal>
        </header>
      </div>

      {/* Marquee 2 Baris Selebar Layar Penuh */}
      <div className="rp-marquee-block">
        <MarqueeRow items={row1} direction="left" isTop />
        <MarqueeRow items={row2} direction="right" />
      </div>

      {/* Baris Bawah */}
      <div className="rp-clients-container rp-clients-bottom">
        <p className="rp-clients-footnote">
          {isEn
            ? '* Several enterprise clients are omitted upon confidentiality request.'
            : '* Beberapa klien enterprise tidak ditampilkan atas permintaan kerahasiaan.'}
        </p>
        <a href="#use-cases" className="rp-clients-cta">
          <span className="rp-clients-cta-line" aria-hidden="true" />
          <span>{isEn ? 'View case studies' : 'Lihat studi kasus'}</span>
          <span className="rp-clients-cta-arrow" aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  );
}

export default LogoStrip;
