'use client';

import React from 'react';
import { Reveal } from './scroll-animations';
import { BlueprintCard } from './blueprint/BlueprintCard';
import { useLanguage } from '../context/language-context';
import {
  RetailBlueprintVisual,
  FinanceBlueprintVisual,
  EducationBlueprintVisual,
  HealthcareBlueprintVisual,
} from './blueprint/BlueprintIllustrations';
import './blueprint-bento.css';

export function UseCasesSection() {
  const { locale } = useLanguage();
  const isEn = locale === 'en';

  return (
    <section id="use-cases" className="rp-bp-section">
      {/* Atmosfer: cahaya radial jade kiri atas + grid 88px + grain */}
      <div aria-hidden="true" className="rp-bp-atmosphere">
        <div className="rp-bp-aurora-tl" />
        <div className="rp-bp-grid-bg" />
        <div className="rp-bp-grain" />
      </div>

      <div className="rp-bp-container">
        {/* Header Section */}
        <header className="rp-bp-header">
          <div className="rp-bp-header-left">
            <Reveal variant="fade" duration={0.65}>
              <div className="rp-bp-eyebrow">
                <span className="rp-bp-eyebrow-line" aria-hidden="true" />
                <span>{isEn ? 'Industry Blueprints' : 'Blueprint Industri'}</span>
                <span className="rp-bp-eyebrow-count">/ 04</span>
              </div>
            </Reveal>

            <Reveal variant="slide-up" delay={0.08} duration={0.75}>
              <h2 className="rp-bp-title">
                {isEn ? 'Precision-engineered' : 'Dirancang presisi'}
                <br />
                <span className="rp-bp-italic rp-bp-jade">
                  {isEn ? 'for your business.' : 'untuk bisnis Anda.'}
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal variant="slide-up" delay={0.16} duration={0.75} className="rp-bp-header-desc">
            <p className="m-0">
              {isEn
                ? 'Every industry has its own conversational rhythm. We’ve drafted the blueprint — you just launch it.'
                : 'Setiap industri punya ritme percakapannya sendiri. Kami sudah menggambar cetak birunya — Anda tinggal menjalankannya.'}
            </p>
          </Reveal>
        </header>

        {/* Bento Asimetris Papan Catur: 7+5, 5+7 */}
        <div className="rp-bp-grid">
          {/* BP-01: Retail & E-Commerce (col-span-7) */}
          <Reveal variant="slide-up" duration={0.75} className="rp-bp-span-7">
            <BlueprintCard>
              <div className="rp-bp-inner">
                <div className="rp-bp-retail-top">
                  <div>
                    <div className="rp-bp-code">
                      <span>BP—01</span>
                      <span className="rp-bp-code-rule" aria-hidden="true" />
                      <span className="rp-bp-code-industry">Retail &amp; E-Commerce</span>
                    </div>

                    <div className="rp-bp-stat-row" style={{ marginTop: '2.25rem' }}>
                      <span className="rp-bp-stat-xl">
                        +40<span className="rp-bp-jade">%</span>
                      </span>
                      <span className="rp-bp-stat-caption">
                        {isEn ? 'checkout conversion' : 'konversi checkout'}
                      </span>
                    </div>
                  </div>

                  <RetailBlueprintVisual />
                </div>

                <div style={{ marginTop: '2.25rem' }}>
                  <h3 className="rp-bp-card-title-lg">
                    {isEn ? 'Order automation & ' : 'Automasi pesanan & '}
                    <span className="rp-bp-italic" style={{ color: 'var(--rp-text-soft)' }}>
                      {isEn ? 'instant tracking.' : 'cek resi instan.'}
                    </span>
                  </h3>
                  <p className="rp-bp-card-desc" style={{ maxWidth: '36rem' }}>
                    {isEn
                      ? 'Orders from Instagram DM and WhatsApp land in one unified inbox. Tracking updates and payment notifications go out automatically — zero manual typing.'
                      : 'Pesanan dari Instagram DM dan WhatsApp masuk ke satu inbox. Update resi dan notifikasi pembayaran terkirim otomatis — tanpa ketik manual satu per satu.'}
                  </p>
                </div>

                <ul className="rp-bp-points">
                  <li>
                    <span className="rp-bp-arrow" aria-hidden="true">&#8627;</span>
                    <span>
                      {isEn
                        ? 'Zero bottlenecks during flash sales & mega campaigns'
                        : 'Tanpa antrean saat flash sale & tanggal kembar'}
                    </span>
                  </li>
                  <li>
                    <span className="rp-bp-arrow" aria-hidden="true">&#8627;</span>
                    <span>
                      {isEn
                        ? 'Connected directly to order systems & product catalogs'
                        : 'Terhubung ke sistem pesanan & katalog produk'}
                    </span>
                  </li>
                </ul>

                <div className="rp-bp-footer">
                  <span>{isEn ? 'Channels · WA · IG' : 'Kanal · WA · IG'}</span>
                  <span className="rp-bp-golive">
                    <span className="rp-bp-golive-dot" aria-hidden="true" />
                    {isEn ? 'Go-live ± 3 days' : 'Go-live ± 3 hari'}
                  </span>
                </div>
              </div>
            </BlueprintCard>
          </Reveal>

          {/* BP-02: Finance & Corporate (col-span-5) */}
          <Reveal variant="slide-up" delay={0.08} duration={0.75} className="rp-bp-span-5">
            <BlueprintCard>
              <div className="rp-bp-inner">
                <div className="rp-bp-code">
                  <span>BP—02</span>
                  <span className="rp-bp-code-rule" aria-hidden="true" />
                  <span className="rp-bp-code-industry">Finance &amp; Corporate</span>
                </div>

                <FinanceBlueprintVisual />

                <div className="rp-bp-stat-row">
                  <span className="rp-bp-stat-lg">
                    60<span className="rp-bp-jade">%</span>
                  </span>
                  <span className="rp-bp-stat-caption">
                    {isEn ? (
                      <>
                        lower CS
                        <br />
                        operating cost
                      </>
                    ) : (
                      <>
                        lebih hemat
                        <br />
                        biaya CS
                      </>
                    )}
                  </span>
                </div>

                <h3 className="rp-bp-card-title-md" style={{ marginTop: '2rem' }}>
                  {isEn ? 'Lead qualification, ' : 'Kualifikasi prospek, '}
                  <span className="rp-bp-italic" style={{ color: 'var(--rp-text-soft)' }}>
                    {isEn ? 'smart escalation.' : 'eskalasi tepat.'}
                  </span>
                </h3>
                <p className="rp-bp-card-desc">
                  {isEn
                    ? 'Screen inquiries from web chat and Telegram, then route high-value prospects fairly to account managers.'
                    : 'Saring pesan dari website dan Telegram, lalu serahkan prospek bernilai tinggi ke account manager secara adil.'}
                </p>

                <div className="rp-bp-tags">
                  <span className="rp-bp-tag">{isEn ? 'Reply < 45s' : 'Respon < 45 dtk'}</span>
                  <span className="rp-bp-tag">
                    {isEn ? 'Enterprise encryption' : 'Enkripsi enterprise'}
                  </span>
                </div>

                <div className="rp-bp-footer">
                  <span>{isEn ? 'Channels · Web · TG' : 'Kanal · Web · TG'}</span>
                  <span className="rp-bp-golive">
                    <span className="rp-bp-golive-dot" aria-hidden="true" />
                    {isEn ? 'Go-live ± 3 days' : 'Go-live ± 3 hari'}
                  </span>
                </div>
              </div>
            </BlueprintCard>
          </Reveal>

          {/* BP-03: Education & Kursus (col-span-5) */}
          <Reveal variant="slide-up" delay={0.04} duration={0.75} className="rp-bp-span-5">
            <BlueprintCard>
              <div className="rp-bp-inner">
                <div className="rp-bp-code">
                  <span>BP—03</span>
                  <span className="rp-bp-code-rule" aria-hidden="true" />
                  <span className="rp-bp-code-industry">
                    {isEn ? 'Education & Courses' : 'Education & Kursus'}
                  </span>
                </div>

                <EducationBlueprintVisual />

                <div className="rp-bp-stat-row">
                  <span className="rp-bp-stat-lg">
                    1.000<span className="rp-bp-jade">+</span>
                  </span>
                  <span className="rp-bp-stat-caption">
                    {isEn ? (
                      <>
                        concurrent
                        <br />
                        applicants
                      </>
                    ) : (
                      <>
                        pendaftar
                        <br />
                        serentak
                      </>
                    )}
                  </span>
                </div>

                <h3 className="rp-bp-card-title-md" style={{ marginTop: '2rem' }}>
                  {isEn ? 'Admissions & advising ' : 'Pendaftaran & konseling '}
                  <span className="rp-bp-italic" style={{ color: 'var(--rp-text-soft)' }}>
                    {isEn ? 'without queues.' : 'tanpa antre.'}
                  </span>
                </h3>
                <p className="rp-bp-card-desc">
                  {isEn
                    ? 'Assist prospective students over WhatsApp and Live Chat. Share tuition, schedules, and admission reminders at scale.'
                    : 'Layani calon siswa via WhatsApp dan Live Chat. Bagikan biaya, jadwal, dan reminder seleksi secara massal.'}
                </p>

                <div className="rp-bp-tags">
                  <span className="rp-bp-tag">Multi-admin</span>
                  <span className="rp-bp-tag">
                    {isEn ? 'Official broadcast' : 'Blast resmi'}
                  </span>
                  <span className="rp-bp-tag">{isEn ? 'Ban-safe' : 'Anti-blokir'}</span>
                </div>

                <div className="rp-bp-footer">
                  <span>{isEn ? 'Channels · WA · Web' : 'Kanal · WA · Web'}</span>
                  <span className="rp-bp-golive">
                    <span className="rp-bp-golive-dot" aria-hidden="true" />
                    {isEn ? 'Go-live ± 3 days' : 'Go-live ± 3 hari'}
                  </span>
                </div>
              </div>
            </BlueprintCard>
          </Reveal>

          {/* BP-04: Klinik & Healthcare (col-span-7) */}
          <Reveal variant="slide-up" delay={0.1} duration={0.75} className="rp-bp-span-7">
            <BlueprintCard>
              <div className="rp-bp-inner">
                <div className="rp-bp-code">
                  <span>BP—04</span>
                  <span className="rp-bp-code-rule" aria-hidden="true" />
                  <span className="rp-bp-code-industry">
                    {isEn ? 'Clinics & Healthcare' : 'Klinik & Healthcare'}
                  </span>
                </div>

                <HealthcareBlueprintVisual />

                <div className="rp-bp-health-mid">
                  <div className="rp-bp-stat-row">
                    <span className="rp-bp-stat-xl">
                      &minus;35<span className="rp-bp-jade">%</span>
                    </span>
                    <span className="rp-bp-stat-caption">
                      {isEn ? (
                        <>
                          patient
                          <br />
                          no-shows
                        </>
                      ) : (
                        <>
                          pasien
                          <br />
                          no-show
                        </>
                      )}
                    </span>
                  </div>

                  <div>
                    <h3 className="rp-bp-card-title-lg">
                      {isEn ? 'Appointment booking & ' : 'Reservasi jadwal & '}
                      <span className="rp-bp-italic" style={{ color: 'var(--rp-text-soft)' }}>
                        {isEn ? 'patient reminders.' : 'pengingat pasien.'}
                      </span>
                    </h3>
                    <p className="rp-bp-card-desc">
                      {isEn
                        ? 'Manage doctor bookings and send automated reminders ahead of visits — so patients never forget or arrive late.'
                        : 'Kelola booking dokter dan kirim pengingat otomatis sebelum hari pemeriksaan — pasien tak lagi lupa atau terlambat.'}
                    </p>
                  </div>
                </div>

                <ul className="rp-bp-points">
                  <li>
                    <span className="rp-bp-arrow" aria-hidden="true">&#8627;</span>
                    <span>
                      {isEn
                        ? 'Smoother, well-organized appointment queues'
                        : 'Antrean janji temu lebih teratur dan rapi'}
                    </span>
                  </li>
                  <li>
                    <span className="rp-bp-arrow" aria-hidden="true">&#8627;</span>
                    <span>
                      {isEn
                        ? 'Instant answers on doctor schedules & facilities'
                        : 'Jawab cepat soal jadwal praktik & fasilitas'}
                    </span>
                  </li>
                </ul>

                <div className="rp-bp-footer">
                  <span>{isEn ? 'Channels · WA · Web' : 'Kanal · WA · Web'}</span>
                  <span className="rp-bp-golive">
                    <span className="rp-bp-golive-dot" aria-hidden="true" />
                    {isEn ? 'Go-live ± 3 days' : 'Go-live ± 3 hari'}
                  </span>
                </div>
              </div>
            </BlueprintCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
