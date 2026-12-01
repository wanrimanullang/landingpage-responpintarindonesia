'use client';

import React from 'react';
import { Reveal } from './scroll-animations';
import { BentoCard } from './features/BentoCard';
import { useLanguage } from '../context/language-context';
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
  const { locale } = useLanguage();
  const isEn = locale === 'en';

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
                <span>{isEn ? 'Capabilities' : 'Kapabilitas'}</span>
                <span className="rp-bento-eyebrow-count">/ 06</span>
              </div>
            </Reveal>

            <Reveal variant="slide-up" delay={0.08} duration={0.75}>
              <h2 className="rp-bento-title">
                {isEn ? 'One workspace,' : 'Satu ruang,'}
                <br />
                <span className="rp-bento-accent rp-bento-accent-jade">
                  {isEn ? 'a thousand conversations.' : 'seribu percakapan.'}
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal variant="slide-up" delay={0.16} duration={0.75} className="rp-bento-header-desc">
            <p className="m-0">
              {isEn
                ? 'Six core foundations that make your customer service team move like an orchestra — calm on the surface, precise on every beat.'
                : 'Enam fondasi yang membuat tim CS Anda bergerak seperti orkestra - tenang di permukaan, presisi di setiap ketukan.'}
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
                      {isEn ? 'One inbox, ' : 'Satu inbox, '}
                      <span className="rp-bento-accent rp-bento-accent-soft">
                        {isEn ? 'every channel.' : 'semua kanal.'}
                      </span>
                    </h3>
                    <p className="rp-card-desc" style={{ maxWidth: '28rem' }}>
                      {isEn
                        ? 'WhatsApp, Instagram DM, Telegram, and Live Chat unified in a single dashboard — no more switching between apps.'
                        : 'WhatsApp, Instagram DM, Telegram, dan Live Chat menyatu dalam satu dasbor - tanpa bolak-balik login antar aplikasi.'}
                    </p>
                  </div>
                  <div className="rp-card-meta-right">
                    {isEn ? '4 CHANNELS' : '4 KANAL'}
                    <br />
                    <span style={{ color: 'var(--rp-jade)' }}>
                      &rarr; {isEn ? '1 SCREEN' : '1 LAYAR'}
                    </span>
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
                    {isEn ? 'Official ' : 'WhatsApp Business '}
                    <span className="rp-bento-accent rp-bento-accent-soft">
                      {isEn ? 'WhatsApp Business.' : 'resmi.'}
                    </span>
                  </h3>
                  <p className="rp-card-desc">
                    {isEn
                      ? 'Meta Cloud API with green-tick verification, compliant bulk broadcasts, and multi-number webhooks.'
                      : 'Meta Cloud API dengan centang hijau, broadcast massal yang aman, dan webhook multi-nomor.'}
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
                    {isEn ? 'Automated ' : 'Delegasi '}
                    <span className="rp-bento-accent rp-bento-accent-soft">
                      {isEn ? 'delegation.' : 'otomatis.'}
                    </span>
                  </h3>
                  <p className="rp-card-desc">
                    {isEn
                      ? 'Round-robin distribution to active agents by division or expertise. No more fighting over chats.'
                      : 'Round-robin ke agen yang aktif, per divisi atau keahlian. Tak ada lagi rebutan chat.'}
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
                    {isEn ? 'Reply in ' : 'Jawab dalam '}
                    <span className="rp-bento-accent rp-bento-accent-soft">
                      {isEn ? 'a single tap.' : 'satu ketuk.'}
                    </span>
                  </h3>
                  <p className="rp-card-desc">
                    {isEn
                      ? 'Quick replies, instant price catalogs, and automated after-hours responses.'
                      : 'Quick reply, katalog harga instan, dan auto-reply saat toko sudah tutup.'}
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
                    {isEn ? 'Know ' : 'Kenali '}
                    <span className="rp-bento-accent rp-bento-accent-soft">
                      {isEn ? 'every customer.' : 'setiap pelanggan.'}
                    </span>
                  </h3>
                  <p className="rp-card-desc">
                    {isEn
                      ? 'Chat history, order records, and custom notes — synced directly with your e-commerce store or database.'
                      : 'Histori chat, riwayat order, dan catatan khusus - tersinkron ke e-commerce atau database Anda.'}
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
                    {isEn ? 'Measure what ' : 'Ukur yang '}
                    <span className="rp-bento-accent rp-bento-accent-jade">
                      {isEn ? 'truly' : 'benar-benar'}
                    </span>{' '}
                    {isEn ? 'matters.' : 'penting.'}
                  </h3>
                  <p className="rp-card-desc" style={{ maxWidth: '24rem' }}>
                    {isEn
                      ? 'Response times, CSAT, hourly volume, and team productivity — transparent and real-time.'
                      : 'Waktu respon, CSAT, volume per jam, dan produktivitas tim - transparan, real-time.'}
                  </p>
                </div>

                <div className="rp-analytics-right">
                  <div className="rp-stats-strip">
                    <div className="rp-stat-cell">
                      <div className="rp-stat-value">
                        42<span className="rp-stat-unit">s</span>
                      </div>
                      <div className="rp-stat-label">
                        {isEn ? 'Avg. response' : 'Rata-rata respon'}
                      </div>
                    </div>
                    <div className="rp-stat-cell">
                      <div className="rp-stat-value">4.9</div>
                      <div className="rp-stat-label">CSAT</div>
                    </div>
                    <div className="rp-stat-cell">
                      <div className="rp-stat-value rp-stat-value-jade">
                        98.7<span className="rp-stat-unit">%</span>
                      </div>
                      <div className="rp-stat-label">
                        {isEn ? 'SLA met' : 'SLA terpenuhi'}
                      </div>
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
