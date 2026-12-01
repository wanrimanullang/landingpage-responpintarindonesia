'use client';

import React from 'react';
import { Reveal } from './scroll-animations';
import { BlueprintCard } from './blueprint/BlueprintCard';
import {
  RetailBlueprintVisual,
  FinanceBlueprintVisual,
  EducationBlueprintVisual,
  HealthcareBlueprintVisual,
} from './blueprint/BlueprintIllustrations';
import './blueprint-bento.css';

export function UseCasesSection() {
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
                <span>Blueprint Industri</span>
                <span className="rp-bp-eyebrow-count">/ 04</span>
              </div>
            </Reveal>

            <Reveal variant="slide-up" delay={0.08} duration={0.75}>
              <h2 className="rp-bp-title">
                Dirancang presisi
                <br />
                <span className="rp-bp-italic rp-bp-jade">untuk bisnis Anda.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal variant="slide-up" delay={0.16} duration={0.75} className="rp-bp-header-desc">
            <p className="m-0">
              Setiap industri punya ritme percakapannya sendiri. Kami sudah menggambar cetak birunya
              — Anda tinggal menjalankannya.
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
                      <span className="rp-bp-stat-caption">konversi checkout</span>
                    </div>
                  </div>

                  <RetailBlueprintVisual />
                </div>

                <div style={{ marginTop: '2.25rem' }}>
                  <h3 className="rp-bp-card-title-lg">
                    Automasi pesanan &amp;{' '}
                    <span className="rp-bp-italic" style={{ color: 'rgba(255,255,255,0.82)' }}>
                      cek resi instan.
                    </span>
                  </h3>
                  <p className="rp-bp-card-desc" style={{ maxWidth: '36rem' }}>
                    Pesanan dari Instagram DM dan WhatsApp masuk ke satu inbox. Update resi dan
                    notifikasi pembayaran terkirim otomatis — tanpa ketik manual satu per satu.
                  </p>
                </div>

                <ul className="rp-bp-points">
                  <li>
                    <span className="rp-bp-arrow" aria-hidden="true">&#8627;</span>
                    <span>Tanpa antrean saat flash sale &amp; tanggal kembar</span>
                  </li>
                  <li>
                    <span className="rp-bp-arrow" aria-hidden="true">&#8627;</span>
                    <span>Terhubung ke sistem pesanan &amp; katalog produk</span>
                  </li>
                </ul>

                <div className="rp-bp-footer">
                  <span>Kanal · WA · IG</span>
                  <span className="rp-bp-golive">
                    <span className="rp-bp-golive-dot" aria-hidden="true" />
                    Go-live ± 3 hari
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
                    lebih hemat
                    <br />
                    biaya CS
                  </span>
                </div>

                <h3 className="rp-bp-card-title-md" style={{ marginTop: '2rem' }}>
                  Kualifikasi prospek,{' '}
                  <span className="rp-bp-italic" style={{ color: 'rgba(255,255,255,0.82)' }}>
                    eskalasi tepat.
                  </span>
                </h3>
                <p className="rp-bp-card-desc">
                  Saring pesan dari website dan Telegram, lalu serahkan prospek bernilai tinggi ke
                  account manager secara adil.
                </p>

                <div className="rp-bp-tags">
                  <span className="rp-bp-tag">Respon &lt; 45 dtk</span>
                  <span className="rp-bp-tag">Enkripsi enterprise</span>
                </div>

                <div className="rp-bp-footer">
                  <span>Kanal · Web · TG</span>
                  <span className="rp-bp-golive">
                    <span className="rp-bp-golive-dot" aria-hidden="true" />
                    Go-live ± 3 hari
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
                  <span className="rp-bp-code-industry">Education &amp; Kursus</span>
                </div>

                <EducationBlueprintVisual />

                <div className="rp-bp-stat-row">
                  <span className="rp-bp-stat-lg">
                    1.000<span className="rp-bp-jade">+</span>
                  </span>
                  <span className="rp-bp-stat-caption">
                    pendaftar
                    <br />
                    serentak
                  </span>
                </div>

                <h3 className="rp-bp-card-title-md" style={{ marginTop: '2rem' }}>
                  Pendaftaran &amp; konseling{' '}
                  <span className="rp-bp-italic" style={{ color: 'rgba(255,255,255,0.82)' }}>
                    tanpa antre.
                  </span>
                </h3>
                <p className="rp-bp-card-desc">
                  Layani calon siswa via WhatsApp dan Live Chat. Bagikan biaya, jadwal, dan reminder
                  seleksi secara massal.
                </p>

                <div className="rp-bp-tags">
                  <span className="rp-bp-tag">Multi-admin</span>
                  <span className="rp-bp-tag">Blast resmi</span>
                  <span className="rp-bp-tag">Anti-blokir</span>
                </div>

                <div className="rp-bp-footer">
                  <span>Kanal · WA · Web</span>
                  <span className="rp-bp-golive">
                    <span className="rp-bp-golive-dot" aria-hidden="true" />
                    Go-live ± 3 hari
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
                  <span className="rp-bp-code-industry">Klinik &amp; Healthcare</span>
                </div>

                <HealthcareBlueprintVisual />

                <div className="rp-bp-health-mid">
                  <div className="rp-bp-stat-row">
                    <span className="rp-bp-stat-xl">
                      &minus;35<span className="rp-bp-jade">%</span>
                    </span>
                    <span className="rp-bp-stat-caption">
                      pasien
                      <br />
                      no-show
                    </span>
                  </div>

                  <div>
                    <h3 className="rp-bp-card-title-lg">
                      Reservasi jadwal &amp;{' '}
                      <span className="rp-bp-italic" style={{ color: 'rgba(255,255,255,0.82)' }}>
                        pengingat pasien.
                      </span>
                    </h3>
                    <p className="rp-bp-card-desc">
                      Kelola booking dokter dan kirim pengingat otomatis sebelum hari pemeriksaan —
                      pasien tak lagi lupa atau terlambat.
                    </p>
                  </div>
                </div>

                <ul className="rp-bp-points">
                  <li>
                    <span className="rp-bp-arrow" aria-hidden="true">&#8627;</span>
                    <span>Antrean janji temu lebih teratur dan rapi</span>
                  </li>
                  <li>
                    <span className="rp-bp-arrow" aria-hidden="true">&#8627;</span>
                    <span>Jawab cepat soal jadwal praktik &amp; fasilitas</span>
                  </li>
                </ul>

                <div className="rp-bp-footer">
                  <span>Kanal · WA · Web</span>
                  <span className="rp-bp-golive">
                    <span className="rp-bp-golive-dot" aria-hidden="true" />
                    Go-live ± 3 hari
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
