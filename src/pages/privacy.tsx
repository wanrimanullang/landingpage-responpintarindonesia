import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './privacy-editorial.css';

const TOC_ITEMS = [
  { id: 's1', num: '01', label: 'Informasi dikumpulkan' },
  { id: 's2', num: '02', label: 'Penggunaan informasi' },
  { id: 's3', num: '03', label: 'Keamanan data' },
  { id: 's4', num: '04', label: 'Pihak ketiga' },
  { id: 's5', num: '05', label: 'Hak pemilik data' },
  { id: 'kontak', num: '→', label: 'Hubungi kami' },
];

export default function PrivacyPage() {
  const [readProgress, setReadProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('s1');

  useEffect(() => {
    document.title = 'Kebijakan Privasi — Respon Pintar';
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

    // Scroll-spy daftar isi via IntersectionObserver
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
          Kebijakan <span className="rp-privacy-italic-jade">privasi.</span>
        </h1>

        <p className="rp-privacy-lead">
          Percakapan pelanggan Anda adalah milik Anda. Halaman ini menjelaskan dengan jelas data apa
          yang kami kumpulkan, untuk apa, dan bagaimana kami menjaganya.
        </p>

        {/* Metadata 4 kolom */}
        <dl className="rp-privacy-meta">
          <div className="rp-privacy-meta-cell">
            <dt>Diperbarui</dt>
            <dd>15 Maret 2025</dd>
          </div>
          <div className="rp-privacy-meta-cell">
            <dt>Entitas</dt>
            <dd>PT Respon Pintar Indonesia</dd>
          </div>
          <div className="rp-privacy-meta-cell">
            <dt>Regulasi</dt>
            <dd>UU PDP No. 27/2022</dd>
          </div>
          <div className="rp-privacy-meta-cell">
            <dt>Waktu baca</dt>
            <dd>&plusmn; 4 menit</dd>
          </div>
        </dl>
      </header>

      {/* 3. RINGKASAN DALAM 30 DETIK */}
      <div className="rp-privacy-container">
        <div className="rp-summary-card">
          <div className="rp-summary-top">
            <span className="rp-summary-label">Ringkasan dalam 30 detik</span>
            <button
              type="button"
              onClick={() => window.print()}
              className="rp-print-btn rp-no-print"
            >
              Cetak / Simpan PDF
            </button>
          </div>

          <div className="rp-summary-grid">
            <div className="rp-summary-cell">
              <div className="rp-summary-cell-title">
                Tidak <span className="rp-privacy-italic-jade">dijual.</span>
              </div>
              <p className="rp-summary-cell-desc">
                Data bisnis dan pesan pelanggan Anda tidak pernah dijual atau disewakan kepada pihak
                mana pun.
              </p>
            </div>
            <div className="rp-summary-cell">
              <div className="rp-summary-cell-title">
                Ter<span className="rp-privacy-italic-jade">enkripsi.</span>
              </div>
              <p className="rp-summary-cell-desc">
                Enkripsi TLS 1.3 saat transmisi (in-transit) dan AES-256 saat penyimpanan (at-rest).
              </p>
            </div>
            <div className="rp-summary-cell">
              <div className="rp-summary-cell-title">
                Ter<span className="rp-privacy-italic-jade">isolasi.</span>
              </div>
              <p className="rp-summary-cell-desc">
                Isolasi database multi-tenant sehingga data percakapan antar perusahaan tidak pernah
                bercampur.
              </p>
            </div>
            <div className="rp-summary-cell">
              <div className="rp-summary-cell-title">
                <span className="rp-privacy-italic-jade">Patuh</span> UU PDP.
              </div>
              <p className="rp-summary-cell-desc">
                Memenuhi regulasi UU Perlindungan Data Pribadi No. 27/2022 beserta hak penuh pemilik
                data.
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
              <span>Daftar Isi</span>
              <span aria-hidden="true">+</span>
            </summary>
            <nav className="rp-toc-list" style={{ marginTop: '0.85rem' }} aria-label="Daftar isi kebijakan privasi">
              {TOC_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rp-toc-link ${activeId === item.id ? 'is-active' : ''}`}
                >
                  <span className="rp-toc-num">{item.num}</span>
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          </details>

          <nav className="rp-toc-desktop" aria-label="Daftar isi kebijakan privasi">
            <div className="rp-toc-title">Daftar isi</div>
            <div className="rp-toc-list">
              {TOC_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rp-toc-link ${activeId === item.id ? 'is-active' : ''}`}
                >
                  <span className="rp-toc-num">{item.num}</span>
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </nav>
        </aside>

        {/* Kanan: Isi Hukum Lengkap (Verbatim) */}
        <article className="rp-doc-article">
          {/* 01 */}
          <section id="s1" className="rp-doc-section">
            <div className="rp-doc-sec-head">
              <span className="rp-doc-sec-num">01</span>
              <h2 className="rp-doc-h2">Informasi yang Kami Kumpulkan</h2>
            </div>
            <p className="rp-doc-intro">
              Kami mengumpulkan data yang Anda berikan secara langsung saat menggunakan platform
              omnichannel Respon Pintar:
            </p>

            <h3 className="rp-doc-h3">1.1 — Informasi yang Anda Berikan</h3>
            <ul className="rp-doc-points">
              <li>Informasi akun bisnis (nama perusahaan, email kerja, nomor telepon resmi)</li>
              <li>
                Informasi pembayaran dan tagihan (diproses melalui payment gateway berlisensi
                PCI-DSS)
              </li>
              <li>
                Pesan, berkas, dan data kontak pelanggan yang dikelola melalui integrasi WhatsApp,
                Instagram, Telegram, dan Live Chat
              </li>
            </ul>

            <h3 className="rp-doc-h3">1.2 — Informasi yang Dikumpulkan Secara Otomatis</h3>
            <ul className="rp-doc-points">
              <li>Log aktivitas platform, waktu respon agen (SLA), dan metrik interaksi percakapan</li>
              <li>Data perangkat dan browser agen CS untuk keperluan audit keamanan</li>
              <li>Kuki sesi (session cookies) untuk otentikasi login aman</li>
            </ul>
          </section>

          {/* 02 */}
          <section id="s2" className="rp-doc-section">
            <div className="rp-doc-sec-head">
              <span className="rp-doc-sec-num">02</span>
              <h2 className="rp-doc-h2">Penggunaan Informasi</h2>
            </div>
            <p className="rp-doc-intro">
              Informasi yang kami kumpulkan digunakan secara eksklusif untuk tujuan operasional
              omnichannel:
            </p>

            <h3 className="rp-doc-h3">2.1 — Tujuan Utama Layanan</h3>
            <ul className="rp-doc-points">
              <li>
                Menyalurkan pesan real-time dari WhatsApp, Instagram, Telegram ke inbox terpadu agen
                CS Anda
              </li>
              <li>
                Menjalankan auto-assignment tiket pesan ke tim customer service yang tersedia
              </li>
              <li>
                Menampilkan profil riwayat transaksi pelanggan (CRM sync) kepada agen saat
                percakapan berlangsung
              </li>
              <li>Menyediakan analitik performa CS dan laporan Service Level Agreement (SLA)</li>
            </ul>

            <h3 className="rp-doc-h3">2.2 — Keamanan &amp; Kepatuhan</h3>
            <ul className="rp-doc-points">
              <li>
                Pencegahan penipuan, akses ilegal, atau serangan siber ke sistem backend omnichannel
              </li>
              <li>Kepatuhan terhadap regulasi UU Perlindungan Data Pribadi (UU PDP No. 27/2022)</li>
            </ul>
          </section>

          {/* 03 */}
          <section id="s3" className="rp-doc-section">
            <div className="rp-doc-sec-head">
              <span className="rp-doc-sec-num">03</span>
              <h2 className="rp-doc-h2">Perlindungan &amp; Keamanan Data</h2>
            </div>
            <p className="rp-doc-intro">
              Kami menerapkan standar keamanan data enterprise untuk menjaga kerahasiaan percakapan
              pelanggan bisnis Anda:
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
                <div className="rp-sec3-label">Pemantauan</div>
                <div className="rp-sec3-val">
                  <span style={{ color: 'var(--rp-jade)' }}>24/7</span>
                </div>
              </div>
            </div>

            <h3 className="rp-doc-h3">3.1 — Keamanan Teknis</h3>
            <ul className="rp-doc-points">
              <li>
                Enkripsi TLS 1.3 saat transmisi data (in-transit) dan enkripsi AES-256 untuk
                penyimpanan (at-rest)
              </li>
              <li>
                Isolasi database multi-tenant sehingga data percakapan antar perusahaan tidak pernah
                bercampur
              </li>
              <li>Pemantauan keamanan 24/7 dan pencadangan data otomatis terenkripsi harian</li>
            </ul>

            <h3 className="rp-doc-h3">3.2 — Akses &amp; Tata Kelola</h3>
            <ul className="rp-doc-points">
              <li>
                Akses internal berbasis Role-Based Access Control (RBAC) dengan prinsip need-to-know
                ketat
              </li>
              <li>Audit keamanan berkala dan peninjauan log akses secara berkala</li>
            </ul>
          </section>

          {/* 04 */}
          <section id="s4" className="rp-doc-section">
            <div className="rp-doc-sec-head">
              <span className="rp-doc-sec-num">04</span>
              <h2 className="rp-doc-h2">Pembagian Data ke Pihak Ketiga</h2>
            </div>

            <blockquote className="rp-doc-quote">
              Kami{' '}
              <span className="rp-privacy-italic-jade">
                tidak pernah menjual atau menyewakan
              </span>{' '}
              data bisnis maupun pesan pelanggan Anda.
            </blockquote>

            <p className="rp-doc-intro">
              Kami berkomitmen penuh tidak pernah menjual atau menyewakan data bisnis maupun pesan
              pelanggan Anda kepada pihak mana pun. Data hanya dibagikan untuk kepentingan teknis:
            </p>

            <ul className="rp-doc-points" style={{ marginTop: '1.5rem' }}>
              <li>
                Penyedia Channel Resmi (Meta Cloud API untuk WhatsApp &amp; Instagram DM, Telegram
                Bot API) sesuai kebutuhan transmisi pesan
              </li>
              <li>
                Penyedia Infrastruktur Cloud Berstandar ISO 27001 / SOC 2 dengan perjanjian
                kerahasiaan ketat
              </li>
              <li>
                Kewajiban hukum resmi dari instansi pemerintah yang berwenang sesuai undang-undang
                Republik Indonesia
              </li>
            </ul>
          </section>

          {/* 05 */}
          <section id="s5" className="rp-doc-section">
            <div className="rp-doc-sec-head">
              <span className="rp-doc-sec-num">05</span>
              <h2 className="rp-doc-h2">Hak Pemilik Data (Data Rights)</h2>
            </div>
            <p className="rp-doc-intro">
              Sesuai UU PDP Republik Indonesia, pengguna platform dan pelanggan memiliki hak penuh
              atas data pribadinya:
            </p>

            <ul className="rp-doc-points" style={{ marginTop: '1.5rem' }}>
              <li>Hak untuk mengakses dan meminta salinan ekspor data riwayat kontak</li>
              <li>Hak untuk memperbarui dan mengoreksi data profil yang tidak akurat</li>
              <li>
                Hak untuk mengajukan penghapusan akun dan pemusnahan data permanen melalui formulir
                khusus di{' '}
                <Link to="/delete-account" className="rp-doc-inline-link">
                  Halaman Hapus Akun
                </Link>
              </li>
            </ul>
          </section>

          {/* Penutup Kontak */}
          <section id="kontak" className="rp-privacy-contact">
            <div className="rp-summary-label">Ada pertanyaan soal data Anda?</div>
            <h2 className="rp-doc-h2" style={{ marginTop: '1.25rem' }}>
              Hubungi tim <span className="rp-privacy-italic-jade">privasi kami.</span>
            </h2>
            <p className="rp-doc-intro" style={{ fontSize: '15px' }}>
              Jika Anda memiliki pertanyaan mengenai kebijakan privasi atau ingin menjalankan hak
              atas data Anda, hubungi tim kami:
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
                <span className="rp-privacy-contact-key">Alamat</span>
                <span style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', textAlign: 'right' }}>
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
