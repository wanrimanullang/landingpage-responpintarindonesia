import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/language-context';
import './privacy-editorial.css';

const TOC_ITEMS = [
  { id: 's1', num: '01', labelId: 'Informasi dikumpulkan', labelEn: 'Information collected' },
  { id: 's2', num: '02', labelId: 'Penggunaan informasi', labelEn: 'Use of information' },
  { id: 's3', num: '03', labelId: 'Keamanan data', labelEn: 'Data security' },
  { id: 's4', num: '04', labelId: 'Pihak ketiga', labelEn: 'Third parties' },
  { id: 's5', num: '05', labelId: 'Hak pemilik data', labelEn: 'Data rights' },
  { id: 'kontak', num: '→', labelId: 'Hubungi kami', labelEn: 'Contact us' },
];

export default function PrivacyPage() {
  const { locale } = useLanguage();
  const isEn = locale === 'en';
  const [readProgress, setReadProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('s1');

  useEffect(() => {
    document.title = isEn ? 'Privacy Policy — Respon Pintar' : 'Kebijakan Privasi — Respon Pintar';
  }, [isEn]);

  useEffect(() => {
    const html = document.documentElement;

    const onScroll = () => {
      const scrollable = html.scrollHeight - html.clientHeight;
      if (scrollable <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(1, Math.max(0, html.scrollTop / scrollable)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections = TOC_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-28% 0px -60% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <main className="rp-privacy">
      {/* 1. Bar Progres Baca */}
      <div className="rp-read-bar-wrap rp-no-print" aria-hidden="true">
        <div
          className="rp-read-bar-fill"
          style={{ transform: `scaleX(${readProgress})` }}
        />
      </div>

      {/* Atmosfer Background */}
      <div aria-hidden="true" className="rp-privacy-atmosphere rp-no-print">
        <div className="rp-privacy-aurora" />
        <div className="rp-privacy-grid-bg" />
        <div className="rp-privacy-grain" />
      </div>

      {/* 2. HERO */}
      <header className="rp-privacy-container rp-privacy-hero">
        <div className="rp-privacy-eyebrow">
          <span className="rp-privacy-eyebrow-line" aria-hidden="true" />
          <span>Legal &amp; Privacy</span>
        </div>

        <h1 className="rp-privacy-h1">
          {isEn ? (
            <>
              Privacy <span className="rp-privacy-italic-jade">policy.</span>
            </>
          ) : (
            <>
              Kebijakan <span className="rp-privacy-italic-jade">privasi.</span>
            </>
          )}
        </h1>

        <p className="rp-privacy-lead">
          {isEn
            ? 'Your customer conversations belong to you. This page clearly explains what data we collect, why we collect it, and how we protect it.'
            : 'Percakapan pelanggan Anda adalah milik Anda. Halaman ini menjelaskan dengan jelas data apa yang kami kumpulkan, untuk apa, dan bagaimana kami menjaganya.'}
        </p>

        {/* Metadata 4 kolom */}
        <dl className="rp-privacy-meta">
          <div className="rp-privacy-meta-cell">
            <dt>{isEn ? 'Updated' : 'Diperbarui'}</dt>
            <dd>{isEn ? 'March 15, 2025' : '15 Maret 2025'}</dd>
          </div>
          <div className="rp-privacy-meta-cell">
            <dt>{isEn ? 'Entity' : 'Entitas'}</dt>
            <dd>PT Respon Pintar Indonesia</dd>
          </div>
          <div className="rp-privacy-meta-cell">
            <dt>{isEn ? 'Regulation' : 'Regulasi'}</dt>
            <dd>{isEn ? 'Indonesia PDP Law No. 27/2022' : 'UU PDP No. 27/2022'}</dd>
          </div>
          <div className="rp-privacy-meta-cell">
            <dt>{isEn ? 'Read time' : 'Waktu baca'}</dt>
            <dd>&plusmn; {isEn ? '4 min' : '4 menit'}</dd>
          </div>
        </dl>
      </header>

      {/* 3. RINGKASAN DALAM 30 DETIK */}
      <div className="rp-privacy-container">
        <div className="rp-summary-card">
          <div className="rp-summary-top">
            <span className="rp-summary-label">
              {isEn ? '30-second summary' : 'Ringkasan dalam 30 detik'}
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="rp-print-btn rp-no-print"
            >
              {isEn ? 'Print / Save PDF' : 'Cetak / Simpan PDF'}
            </button>
          </div>

          <div className="rp-summary-grid">
            <div className="rp-summary-cell">
              <div className="rp-summary-cell-title">
                {isEn ? (
                  <>
                    Never <span className="rp-privacy-italic-jade">sold.</span>
                  </>
                ) : (
                  <>
                    Tidak <span className="rp-privacy-italic-jade">dijual.</span>
                  </>
                )}
              </div>
              <p className="rp-summary-cell-desc">
                {isEn
                  ? 'Your business data and customer messages are never sold or rented to any third party.'
                  : 'Data bisnis dan pesan pelanggan Anda tidak pernah dijual atau disewakan kepada pihak mana pun.'}
              </p>
            </div>
            <div className="rp-summary-cell">
              <div className="rp-summary-cell-title">
                {isEn ? (
                  <>
                    End-to-end <span className="rp-privacy-italic-jade">encrypted.</span>
                  </>
                ) : (
                  <>
                    Ter<span className="rp-privacy-italic-jade">enkripsi.</span>
                  </>
                )}
              </div>
              <p className="rp-summary-cell-desc">
                {isEn
                  ? 'TLS 1.3 encryption in transit and AES-256 encryption at rest.'
                  : 'Enkripsi TLS 1.3 saat transmisi (in-transit) dan AES-256 saat penyimpanan (at-rest).'}
              </p>
            </div>
            <div className="rp-summary-cell">
              <div className="rp-summary-cell-title">
                {isEn ? (
                  <>
                    Tenant <span className="rp-privacy-italic-jade">isolated.</span>
                  </>
                ) : (
                  <>
                    Ter<span className="rp-privacy-italic-jade">isolasi.</span>
                  </>
                )}
              </div>
              <p className="rp-summary-cell-desc">
                {isEn
                  ? 'Multi-tenant database isolation ensures conversation data across companies never mixes.'
                  : 'Isolasi database multi-tenant sehingga data percakapan antar perusahaan tidak pernah bercampur.'}
              </p>
            </div>
            <div className="rp-summary-cell">
              <div className="rp-summary-cell-title">
                {isEn ? (
                  <>
                    <span className="rp-privacy-italic-jade">PDP Law</span> compliant.
                  </>
                ) : (
                  <>
                    <span className="rp-privacy-italic-jade">Patuh</span> UU PDP.
                  </>
                )}
              </div>
              <p className="rp-summary-cell-desc">
                {isEn
                  ? 'Compliant with Indonesia Personal Data Protection Law No. 27/2022 with full data subject rights.'
                  : 'Memenuhi regulasi UU Perlindungan Data Pribadi No. 27/2022 beserta hak penuh pemilik data.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. ISI DOKUMEN */}
      <div className="rp-privacy-container rp-doc-layout">
        {/* Kiri: Daftar Isi Sticky (Desktop) & Dropdown (Mobile) */}
        <aside className="rp-doc-aside rp-no-print">
          <details className="rp-toc-mobile">
            <summary>
              <span>{isEn ? 'Table of Contents' : 'Daftar Isi'}</span>
              <span aria-hidden="true">+</span>
            </summary>
            <nav
              className="rp-toc-list"
              style={{ marginTop: '0.85rem' }}
              aria-label={isEn ? 'Privacy policy table of contents' : 'Daftar isi kebijakan privasi'}
            >
              {TOC_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rp-toc-link ${activeId === item.id ? 'is-active' : ''}`}
                >
                  <span className="rp-toc-num">{item.num}</span>
                  <span>{isEn ? item.labelEn : item.labelId}</span>
                </a>
              ))}
            </nav>
          </details>

          <nav
            className="rp-toc-desktop"
            aria-label={isEn ? 'Privacy policy table of contents' : 'Daftar isi kebijakan privasi'}
          >
            <div className="rp-toc-title">{isEn ? 'Contents' : 'Daftar isi'}</div>
            <div className="rp-toc-list">
              {TOC_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rp-toc-link ${activeId === item.id ? 'is-active' : ''}`}
                >
                  <span className="rp-toc-num">{item.num}</span>
                  <span>{isEn ? item.labelEn : item.labelId}</span>
                </a>
              ))}
            </div>
          </nav>
        </aside>

        {/* Kanan: Isi Hukum Lengkap */}
        <article className="rp-doc-article">
          {/* 01 */}
          <section id="s1" className="rp-doc-section">
            <div className="rp-doc-sec-head">
              <span className="rp-doc-sec-num">01</span>
              <h2 className="rp-doc-h2">
                {isEn ? 'Information We Collect' : 'Informasi yang Kami Kumpulkan'}
              </h2>
            </div>
            <p className="rp-doc-intro">
              {isEn
                ? 'We collect information you provide directly when using the Respon Pintar omnichannel platform:'
                : 'Kami mengumpulkan data yang Anda berikan secara langsung saat menggunakan platform omnichannel Respon Pintar:'}
            </p>

            <h3 className="rp-doc-h3">
              {isEn ? '1.1 — Information You Provide' : '1.1 — Informasi yang Anda Berikan'}
            </h3>
            <ul className="rp-doc-points">
              <li>
                {isEn
                  ? 'Business account details (company name, work email, official phone number)'
                  : 'Informasi akun bisnis (nama perusahaan, email kerja, nomor telepon resmi)'}
              </li>
              <li>
                {isEn
                  ? 'Billing and payment details (processed via PCI-DSS licensed payment gateways)'
                  : 'Informasi pembayaran dan tagihan (diproses melalui payment gateway berlisensi PCI-DSS)'}
              </li>
              <li>
                {isEn
                  ? 'Customer messages, attachments, and contact data managed through WhatsApp, Instagram, Telegram, and Live Chat integrations'
                  : 'Pesan, berkas, dan data kontak pelanggan yang dikelola melalui integrasi WhatsApp, Instagram, Telegram, dan Live Chat'}
              </li>
            </ul>

            <h3 className="rp-doc-h3">
              {isEn
                ? '1.2 — Automatically Collected Information'
                : '1.2 — Informasi yang Dikumpulkan Secara Otomatis'}
            </h3>
            <ul className="rp-doc-points">
              <li>
                {isEn
                  ? 'Platform activity logs, agent response times (SLA), and conversation interaction metrics'
                  : 'Log aktivitas platform, waktu respon agen (SLA), dan metrik interaksi percakapan'}
              </li>
              <li>
                {isEn
                  ? 'Customer service agent device and browser metadata for security auditing'
                  : 'Data perangkat dan browser agen CS untuk keperluan audit keamanan'}
              </li>
              <li>
                {isEn
                  ? 'Session cookies required for secure login authentication'
                  : 'Kuki sesi (session cookies) untuk otentikasi login aman'}
              </li>
            </ul>
          </section>

          {/* 02 */}
          <section id="s2" className="rp-doc-section">
            <div className="rp-doc-sec-head">
              <span className="rp-doc-sec-num">02</span>
              <h2 className="rp-doc-h2">
                {isEn ? 'How We Use Information' : 'Penggunaan Informasi'}
              </h2>
            </div>
            <p className="rp-doc-intro">
              {isEn
                ? 'The information we collect is used exclusively for omnichannel platform operations:'
                : 'Informasi yang kami kumpulkan digunakan secara eksklusif untuk tujuan operasional omnichannel:'}
            </p>

            <h3 className="rp-doc-h3">
              {isEn ? '2.1 — Core Service Delivery' : '2.1 — Tujuan Utama Layanan'}
            </h3>
            <ul className="rp-doc-points">
              <li>
                {isEn
                  ? 'Delivering real-time messages from WhatsApp, Instagram, and Telegram into your unified agent inbox'
                  : 'Menyalurkan pesan real-time dari WhatsApp, Instagram, Telegram ke inbox terpadu agen CS Anda'}
              </li>
              <li>
                {isEn
                  ? 'Running automated ticket assignment to available customer service agents'
                  : 'Menjalankan auto-assignment tiket pesan ke tim customer service yang tersedia'}
              </li>
              <li>
                {isEn
                  ? 'Surfacing customer transaction history profiles (CRM sync) to agents during live conversations'
                  : 'Menampilkan profil riwayat transaksi pelanggan (CRM sync) kepada agen saat percakapan berlangsung'}
              </li>
              <li>
                {isEn
                  ? 'Providing CS performance analytics and Service Level Agreement (SLA) reports'
                  : 'Menyediakan analitik performa CS dan laporan Service Level Agreement (SLA)'}
              </li>
            </ul>

            <h3 className="rp-doc-h3">
              {isEn ? '2.2 — Security & Compliance' : '2.2 — Keamanan & Kepatuhan'}
            </h3>
            <ul className="rp-doc-points">
              <li>
                {isEn
                  ? 'Preventing fraud, unauthorized access, or cyberattacks against omnichannel backend systems'
                  : 'Pencegahan penipuan, akses ilegal, atau serangan siber ke sistem backend omnichannel'}
              </li>
              <li>
                {isEn
                  ? 'Ensuring compliance with Indonesia Personal Data Protection Law (UU PDP No. 27/2022)'
                  : 'Kepatuhan terhadap regulasi UU Perlindungan Data Pribadi (UU PDP No. 27/2022)'}
              </li>
            </ul>
          </section>

          {/* 03 */}
          <section id="s3" className="rp-doc-section">
            <div className="rp-doc-sec-head">
              <span className="rp-doc-sec-num">03</span>
              <h2 className="rp-doc-h2">
                {isEn ? 'Data Protection & Security' : 'Perlindungan & Keamanan Data'}
              </h2>
            </div>
            <p className="rp-doc-intro">
              {isEn
                ? 'We apply enterprise-grade security standards to safeguard the confidentiality of your business conversations:'
                : 'Kami menerapkan standar keamanan data enterprise untuk menjaga kerahasiaan percakapan pelanggan bisnis Anda:'}
            </p>

            {/* Sorotan Teknis 3 Sel */}
            <div className="rp-sec3-grid">
              <div className="rp-sec3-cell">
                <div className="rp-sec3-label">In-transit</div>
                <div className="rp-sec3-val">
                  TLS <span style={{ color: 'var(--rp-jade)' }}>1.3</span>
                </div>
              </div>
              <div className="rp-sec3-cell">
                <div className="rp-sec3-label">At-rest</div>
                <div className="rp-sec3-val">
                  AES-<span style={{ color: 'var(--rp-jade)' }}>256</span>
                </div>
              </div>
              <div className="rp-sec3-cell">
                <div className="rp-sec3-label">{isEn ? 'Monitoring' : 'Pemantauan'}</div>
                <div className="rp-sec3-val">
                  <span style={{ color: 'var(--rp-jade)' }}>24/7</span>
                </div>
              </div>
            </div>

            <h3 className="rp-doc-h3">
              {isEn ? '3.1 — Technical Safeguards' : '3.1 — Keamanan Teknis'}
            </h3>
            <ul className="rp-doc-points">
              <li>
                {isEn
                  ? 'TLS 1.3 encryption during data transmission (in-transit) and AES-256 encryption for storage (at-rest)'
                  : 'Enkripsi TLS 1.3 saat transmisi data (in-transit) dan enkripsi AES-256 untuk penyimpanan (at-rest)'}
              </li>
              <li>
                {isEn
                  ? 'Multi-tenant database isolation so conversation data between companies is never commingled'
                  : 'Isolasi database multi-tenant sehingga data percakapan antar perusahaan tidak pernah bercampur'}
              </li>
              <li>
                {isEn
                  ? '24/7 security monitoring and automated encrypted daily backups'
                  : 'Pemantauan keamanan 24/7 dan pencadangan data otomatis terenkripsi harian'}
              </li>
            </ul>

            <h3 className="rp-doc-h3">
              {isEn ? '3.2 — Access & Governance' : '3.2 — Akses & Tata Kelola'}
            </h3>
            <ul className="rp-doc-points">
              <li>
                {isEn
                  ? 'Internal Role-Based Access Control (RBAC) governed by strict need-to-know principles'
                  : 'Akses internal berbasis Role-Based Access Control (RBAC) dengan prinsip need-to-know ketat'}
              </li>
              <li>
                {isEn
                  ? 'Regular security audits and periodic access log reviews'
                  : 'Audit keamanan berkala dan peninjauan log akses secara berkala'}
              </li>
            </ul>
          </section>

          {/* 04 */}
          <section id="s4" className="rp-doc-section">
            <div className="rp-doc-sec-head">
              <span className="rp-doc-sec-num">04</span>
              <h2 className="rp-doc-h2">
                {isEn ? 'Third-Party Data Sharing' : 'Pembagian Data ke Pihak Ketiga'}
              </h2>
            </div>

            <blockquote className="rp-doc-quote">
              {isEn ? (
                <>
                  We{' '}
                  <span className="rp-privacy-italic-jade">never sell or rent</span>{' '}
                  your business data or customer messages.
                </>
              ) : (
                <>
                  Kami{' '}
                  <span className="rp-privacy-italic-jade">
                    tidak pernah menjual atau menyewakan
                  </span>{' '}
                  data bisnis maupun pesan pelanggan Anda.
                </>
              )}
            </blockquote>

            <p className="rp-doc-intro">
              {isEn
                ? 'We are fully committed to never selling or renting your business data or customer messages to any party. Data is shared strictly for essential technical operations:'
                : 'Kami berkomitmen penuh tidak pernah menjual atau menyewakan data bisnis maupun pesan pelanggan Anda kepada pihak mana pun. Data hanya dibagikan untuk kepentingan teknis:'}
            </p>

            <ul className="rp-doc-points" style={{ marginTop: '1.5rem' }}>
              <li>
                {isEn
                  ? 'Official channel providers (Meta Cloud API for WhatsApp & Instagram DM, Telegram Bot API) strictly as required for message delivery'
                  : 'Penyedia Channel Resmi (Meta Cloud API untuk WhatsApp & Instagram DM, Telegram Bot API) sesuai kebutuhan transmisi pesan'}
              </li>
              <li>
                {isEn
                  ? 'ISO 27001 / SOC 2 certified cloud infrastructure providers bound by strict confidentiality agreements'
                  : 'Penyedia Infrastruktur Cloud Berstandar ISO 27001 / SOC 2 dengan perjanjian kerahasiaan ketat'}
              </li>
              <li>
                {isEn
                  ? 'Official legal obligations requested by authorized government institutions under the laws of the Republic of Indonesia'
                  : 'Kewajiban hukum resmi dari instansi pemerintah yang berwenang sesuai undang-undang Republik Indonesia'}
              </li>
            </ul>
          </section>

          {/* 05 */}
          <section id="s5" className="rp-doc-section">
            <div className="rp-doc-sec-head">
              <span className="rp-doc-sec-num">05</span>
              <h2 className="rp-doc-h2">
                {isEn ? 'Data Subject Rights' : 'Hak Pemilik Data (Data Rights)'}
              </h2>
            </div>
            <p className="rp-doc-intro">
              {isEn
                ? 'Under Indonesia’s PDP Law, platform users and end customers hold full rights over their personal data:'
                : 'Sesuai UU PDP Republik Indonesia, pengguna platform dan pelanggan memiliki hak penuh atas data pribadinya:'}
            </p>

            <ul className="rp-doc-points" style={{ marginTop: '1.5rem' }}>
              <li>
                {isEn
                  ? 'Right to access and request an export copy of contact and conversation history'
                  : 'Hak untuk mengakses dan meminta salinan ekspor data riwayat kontak'}
              </li>
              <li>
                {isEn
                  ? 'Right to update and rectify inaccurate profile information'
                  : 'Hak untuk memperbarui dan mengoreksi data profil yang tidak akurat'}
              </li>
              <li>
                {isEn ? (
                  <>
                    Right to request account deletion and permanent data erasure through our dedicated{' '}
                    <Link to="/delete-account" className="rp-doc-inline-link">
                      Account Deletion Page
                    </Link>
                  </>
                ) : (
                  <>
                    Hak untuk mengajukan penghapusan akun dan pemusnahan data permanen melalui formulir
                    khusus di{' '}
                    <Link to="/delete-account" className="rp-doc-inline-link">
                      Halaman Hapus Akun
                    </Link>
                  </>
                )}
              </li>
            </ul>
          </section>

          {/* Penutup Kontak */}
          <section id="kontak" className="rp-privacy-contact">
            <div className="rp-summary-label">
              {isEn ? 'Questions about your data?' : 'Ada pertanyaan soal data Anda?'}
            </div>
            <h2 className="rp-doc-h2" style={{ marginTop: '1.25rem' }}>
              {isEn ? (
                <>
                  Contact our <span className="rp-privacy-italic-jade">privacy team.</span>
                </>
              ) : (
                <>
                  Hubungi tim <span className="rp-privacy-italic-jade">privasi kami.</span>
                </>
              )}
            </h2>
            <p className="rp-doc-intro" style={{ fontSize: '15px' }}>
              {isEn
                ? 'If you have questions about this privacy policy or wish to exercise your data rights, reach out to our team:'
                : 'Jika Anda memiliki pertanyaan mengenai kebijakan privasi atau ingin menjalankan hak atas data Anda, hubungi tim kami:'}
            </p>

            <div className="rp-privacy-contact-rows">
              <a href="mailto:support@responpintar.com" className="rp-privacy-contact-row">
                <span className="rp-privacy-contact-key">Email</span>
                <span style={{ fontSize: '15px' }}>
                  support@responpintar.com <span aria-hidden="true">&#8599;</span>
                </span>
              </a>
              <a
                href="https://wa.me/6282189885080"
                target="_blank"
                rel="noopener noreferrer"
                className="rp-privacy-contact-row"
              >
                <span className="rp-privacy-contact-key">WhatsApp Support</span>
                <span style={{ fontSize: '15px' }}>
                  +62 821-8988-5080 <span aria-hidden="true">&#8599;</span>
                </span>
              </a>
              <div className="rp-privacy-contact-row">
                <span className="rp-privacy-contact-key">{isEn ? 'Address' : 'Alamat'}</span>
                <span style={{ fontSize: '15px', color: 'var(--rp-mist)', textAlign: 'right' }}>
                  Plaza Aminta 5th Fl/504, South Jakarta 12310
                </span>
              </div>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
