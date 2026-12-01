'use client';

import React from 'react';
import { Reveal } from './scroll-animations';
import { BentoCard } from './features/BentoCard';
import {
  UnifiedInboxVisual,
  OfficialApiVisual,
  RoutingVisual,
  QuickActionVisual,
  CrmSyncVisual,
  AnalyticsChartVisual,
} from './features/FeatureIllustrations';
import './features-bento.css';

export function FeaturesSection() {
  return (
    <section id="features" className="rp-bento-section">
      {/* Atmosfer: cahaya radial jade + grid 88px + tekstur grain */}
      <div aria-hidden="true" className="rp-bento-atmosphere">
        <div className="rp-bento-aurora-top" />
        <div className="rp-bento-aurora-bottom" />
        <div className="rp-bento-grid-bg" />
        <div className="rp-bento-grain" />
      </div>

      <div className="rp-bento-container">
        {/* Header Section */}
        <header className="rp-bento-header">
          <div className="rp-bento-header-left">
            <Reveal variant="fade" duration={0.65}>
              <div className="rp-bento-eyebrow">
                <span className="rp-bento-eyebrow-line" aria-hidden="true" />
                <span>Kapabilitas</span>
                <span className="rp-bento-eyebrow-count">/ 06</span>
              </div>
            </Reveal>

            <Reveal variant="slide-up" delay={0.08} duration={0.75}>
              <h2 className="rp-bento-title">
                Satu ruang,
                <br />
                <span className="rp-bento-accent rp-bento-accent-jade">
                  seribu percakapan.
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal variant="slide-up" delay={0.16} duration={0.75} className="rp-bento-header-desc">
            <p className="m-0">
              Enam fondasi yang membuat tim CS Anda bergerak seperti orkestra - tenang di permukaan,
              presisi di setiap ketukan.
            </p>
          </Reveal>
        </header>

        {/* Bento Grid 12 Kolom */}
        <div className="rp-bento-grid">
          {/* 01 - Unified Inbox (col-span-7) */}
          <Reveal variant="slide-up" duration={0.75} className="rp-span-7">
            <BentoCard numeral="i" numeralSize="lg" className="rp-bento-card-hero">
              <div className="rp-card-inner">
                <div className="rp-card-top">
                  <span>01 - Unified Inbox</span>
                  <span className="rp-live-indicator">
                    <span className="rp-live-dot" aria-hidden="true" />
                    Live
                  </span>
                </div>

                <UnifiedInboxVisual />

                <div className="rp-card-bottom-grid">
                  <div>
                    <h3 className="rp-card-title-lg">
                      Satu inbox,{' '}
                      <span className="rp-bento-accent rp-bento-accent-soft">semua kanal.</span>
                    </h3>
                    <p className="rp-card-desc" style={{ maxWidth: '28rem' }}>
                      WhatsApp, Instagram DM, Telegram, dan Live Chat menyatu dalam satu dasbor -
                      tanpa bolak-balik login antar aplikasi.
                    </p>
                  </div>
                  <div className="rp-card-meta-right">
                    4 KANAL
                    <br />
                    <span style={{ color: 'var(--rp-jade)' }}>&rarr; 1 LAYAR</span>
                  </div>
                </div>
              </div>
            </BentoCard>
          </Reveal>

          {/* 02 - Official API (col-span-5) */}
          <Reveal variant="slide-up" delay={0.08} duration={0.75} className="rp-span-5">
            <BentoCard numeral="ii" numeralSize="lg">
              <div className="rp-card-inner">
                <div className="rp-card-top">
                  <span>02 - Official API</span>
                </div>

                <OfficialApiVisual />

                <div style={{ marginTop: 'auto' }}>
                  <h3 className="rp-card-title-md">
                    WhatsApp Business{' '}
                    <span className="rp-bento-accent rp-bento-accent-soft">resmi.</span>
                  </h3>
                  <p className="rp-card-desc">
                    Meta Cloud API dengan centang hijau, broadcast massal yang aman, dan webhook
                    multi-nomor.
                  </p>
                  <div className="rp-tag-row">
                    <span className="rp-tag-pill">Verified</span>
                    <span className="rp-tag-pill">Broadcast</span>
                    <span className="rp-tag-pill">Webhook</span>
                  </div>
                </div>
              </div>
            </BentoCard>
          </Reveal>

          {/* 03 - Routing (col-span-4) */}
          <Reveal variant="slide-up" delay={0.04} duration={0.75} className="rp-span-4">
            <BentoCard numeral="iii" numeralSize="md">
              <div className="rp-card-inner">
                <div className="rp-card-top">
                  <span>03 - Routing</span>
                </div>

                <RoutingVisual />

                <div style={{ marginTop: 'auto' }}>
                  <h3 className="rp-card-title-md">
                    Delegasi{' '}
                    <span className="rp-bento-accent rp-bento-accent-soft">otomatis.</span>
                  </h3>
                  <p className="rp-card-desc">
                    Round-robin ke agen yang aktif, per divisi atau keahlian. Tak ada lagi rebutan
                    chat.
                  </p>
                </div>
              </div>
            </BentoCard>
          </Reveal>

          {/* 04 - Quick Action (col-span-4) */}
          <Reveal variant="slide-up" delay={0.1} duration={0.75} className="rp-span-4">
            <BentoCard numeral="iv" numeralSize="md">
              <div className="rp-card-inner">
                <div className="rp-card-top">
                  <span>04 - Quick Action</span>
                </div>

                <QuickActionVisual />

                <div style={{ marginTop: 'auto' }}>
                  <h3 className="rp-card-title-md">
                    Jawab dalam{' '}
                    <span className="rp-bento-accent rp-bento-accent-soft">satu ketuk.</span>
                  </h3>
                  <p className="rp-card-desc">
                    Quick reply, katalog harga instan, dan auto-reply saat toko sudah tutup.
                  </p>
                </div>
              </div>
            </BentoCard>
          </Reveal>

          {/* 05 - CRM Sync (col-span-4) */}
          <Reveal variant="slide-up" delay={0.16} duration={0.75} className="rp-span-4">
            <BentoCard numeral="v" numeralSize="md">
              <div className="rp-card-inner">
                <div className="rp-card-top">
                  <span>05 - CRM Sync</span>
                </div>

                <CrmSyncVisual />

                <div style={{ marginTop: 'auto' }}>
                  <h3 className="rp-card-title-md">
                    Kenali{' '}
                    <span className="rp-bento-accent rp-bento-accent-soft">setiap pelanggan.</span>
                  </h3>
                  <p className="rp-card-desc">
                    Histori chat, riwayat order, dan catatan khusus - tersinkron ke e-commerce atau
                    database Anda.
                  </p>
                </div>
              </div>
            </BentoCard>
          </Reveal>

          {/* 06 - Analytics & SLA (col-span-12) */}
          <Reveal variant="slide-up" delay={0.08} duration={0.8} className="rp-span-12">
            <BentoCard numeral="vi" numeralSize="xl">
              <div className="rp-analytics-layout">
                <div className="rp-analytics-left">
                  <div className="rp-card-top">
                    <span>06 - Analytics &amp; SLA</span>
                  </div>
                  <h3 className="rp-card-title-lg" style={{ marginTop: '2rem' }}>
                    Ukur yang{' '}
                    <span className="rp-bento-accent rp-bento-accent-jade">benar-benar</span>{' '}
                    penting.
                  </h3>
                  <p className="rp-card-desc" style={{ maxWidth: '24rem' }}>
                    Waktu respon, CSAT, volume per jam, dan produktivitas tim - transparan,
                    real-time.
                  </p>
                </div>

                <div className="rp-analytics-right">
                  <div className="rp-stats-strip">
                    <div className="rp-stat-cell">
                      <div className="rp-stat-value">
                        42<span className="rp-stat-unit">s</span>
                      </div>
                      <div className="rp-stat-label">Rata-rata respon</div>
                    </div>
                    <div className="rp-stat-cell">
                      <div className="rp-stat-value">4.9</div>
                      <div className="rp-stat-label">CSAT</div>
                    </div>
                    <div className="rp-stat-cell">
                      <div className="rp-stat-value rp-stat-value-jade">
                        98.7<span className="rp-stat-unit">%</span>
                      </div>
                      <div className="rp-stat-label">SLA terpenuhi</div>
                    </div>
                  </div>

                  <AnalyticsChartVisual />
                </div>
              </div>
            </BentoCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
