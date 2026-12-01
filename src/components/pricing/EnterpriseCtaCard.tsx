import React from 'react';
import { Reveal } from '../scroll-animations';
import { useLanguage } from '../../context/language-context';
import '../enterprise-footer.css';

function EnterpriseServerVisual() {
  const numbers = [
    { y: 26, label: '+62·0811' },
    { y: 62, label: '+62·0812' },
    { y: 98, label: '+62·0813' },
    { y: 134, label: '+62·0814' },
  ];

  return (
    <svg viewBox="0 0 360 190" className="w-full" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="rp-ent-srv-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="var(--rp-jade)" stopOpacity="0.28" />
          <stop offset="1" stopColor="var(--rp-jade)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft jade glow behind server rack */}
      <circle cx="272" cy="90" r="72" fill="url(#rp-ent-srv-glow)" />

      {/* 4 WA number pills + animated dashed jade curves */}
      {numbers.map((item) => (
        <g key={item.label}>
          <rect
            x="4"
            y={item.y - 12}
            width="78"
            height="24"
            rx="12"
            stroke="var(--rp-svg-stroke)"
            strokeOpacity="0.18"
            fill="var(--rp-surface)"
          />
          <text
            x="16"
            y={item.y + 3}
            fontFamily="JetBrains Mono, ui-monospace, monospace"
            fontSize="9"
            fill="var(--rp-mist)"
            letterSpacing="0.8"
          >
            {item.label}
          </text>
          <path
            d={`M82 ${item.y} C148 ${item.y} 154 90 212 90`}
            stroke="var(--rp-jade)"
            strokeOpacity="0.7"
            strokeWidth="1.2"
            className="rp-ent-flow"
          />
        </g>
      ))}

      {/* Junction node */}
      <circle cx="212" cy="90" r="3.5" fill="var(--rp-jade)" />

      {/* 3-tier Dedicated Server Rack */}
      <g stroke="var(--rp-svg-stroke)" strokeOpacity="0.22" fill="var(--rp-surface)">
        <rect x="224" y="42" width="100" height="26" rx="6" />
        <rect x="224" y="77" width="100" height="26" rx="6" />
        <rect x="224" y="112" width="100" height="26" rx="6" />
      </g>

      {/* Rack horizontal slots & jade LEDs */}
      {[55, 90, 125].map((cy) => (
        <g key={cy}>
          <circle cx="238" cy={cy} r="2.5" fill="var(--rp-jade)" />
          <line x1="248" y1={cy} x2="294" y2={cy} stroke="var(--rp-svg-stroke)" strokeOpacity="0.18" />
          <line x1="302" y1={cy} x2="314" y2={cy} stroke="var(--rp-jade)" strokeOpacity="0.55" />
        </g>
      ))}

      {/* Label DEDICATED · ID-JKT */}
      <text
        x="224"
        y="28"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        fontSize="8.5"
        fill="var(--rp-jade)"
        letterSpacing="1.4"
      >
        DEDICATED · ID-JKT
      </text>

      {/* Dimension line: 99.9% UPTIME */}
      <g stroke="var(--rp-svg-stroke)" strokeOpacity="0.22">
        <line x1="224" y1="156" x2="324" y2="156" />
        <line x1="224" y1="152" x2="224" y2="160" />
        <line x1="324" y1="152" x2="324" y2="160" />
      </g>
      <text
        x="234"
        y="174"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        fontSize="8.5"
        fill="var(--rp-mist)"
        letterSpacing="1.4"
      >
        99.9% UPTIME
      </text>
    </svg>
  );
}

export function EnterpriseCtaCard() {
  const { locale } = useLanguage();
  const isEn = locale === 'en';
  const waHref = isEn
    ? 'https://wa.me/6282189885080?text=Hello%20ResponPintar,%20I%20would%20like%20to%20schedule%20an%20enterprise%20consultation.'
    : 'https://wa.me/6282189885080?text=Halo%20ResponPintar,%20saya%20ingin%20jadwalkan%20konsultasi%20paket%20enterprise.';

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="pricing" className="rp-ent-wrap">
      {/* Atmosfer: cahaya radial jade tengah + grid 88px + grain */}
      <div aria-hidden="true" className="rp-ent-atmosphere">
        <div className="rp-ent-aurora" />
        <div className="rp-ent-grid-bg" />
        <div className="rp-ent-grain" />
      </div>

      <Reveal variant="slide-up" duration={0.8}>
        <article className="rp-ent-card" onPointerMove={handlePointerMove}>
          <div className="rp-ent-ticks" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>

          <div className="rp-ent-grid">
            {/* Kolom Kiri (7/12) */}
            <div className="rp-ent-left">
              <div className="rp-ent-eyebrow">
                <span className="rp-ent-eyebrow-line" aria-hidden="true" />
                <span>Enterprise</span>
              </div>

              <h3 className="rp-ent-title">
                {isEn ? 'Built for scale,' : 'Skala besar,'}
                <br />
                <span className="rp-ent-title-accent">
                  {isEn ? 'tailored to you.' : 'dirancang khusus.'}
                </span>
              </h3>

              <p className="rp-ent-desc">
                {isEn
                  ? 'Multi-number setups, dedicated servers, official WhatsApp green-tick verification, and custom ticket workflows aligned with your team’s SOP — built together from the ground up.'
                  : 'Multi-nomor, dedicated server, centang hijau WhatsApp, hingga alur tiket sesuai SOP tim Anda — kami rakit bersama, dari nol.'}
              </p>

              <div className="rp-ent-actions">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rp-ent-btn-primary"
                >
                  <span>{isEn ? 'Schedule a consultation' : 'Jadwalkan konsultasi'}</span>
                  <span className="rp-ent-btn-arrow" aria-hidden="true">&rarr;</span>
                </a>

                <a
                  href="https://crm.responpintar.com/auth/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rp-ent-btn-secondary"
                >
                  {isEn ? 'Start 14-day free trial' : 'Coba gratis 14 hari'}
                </a>
              </div>

              <p className="rp-ent-note">
                {isEn ? 'No credit card required · Cancel anytime' : 'Tanpa kartu kredit · Batal kapan saja'}
              </p>
            </div>

            {/* Kolom Kanan (5/12) */}
            <div className="rp-ent-right">
              <EnterpriseServerVisual />

              <div className="rp-ent-contacts">
                <a href="mailto:support@responpintar.com" className="rp-ent-contact-row">
                  <span className="rp-ent-contact-label">Email</span>
                  <span className="rp-ent-contact-val">
                    <span>support@responpintar.com</span>
                    <span className="rp-ent-contact-ext" aria-hidden="true">&#8599;</span>
                  </span>
                </a>

                <a href="tel:+6282189885080" className="rp-ent-contact-row">
                  <span className="rp-ent-contact-label">{isEn ? 'Phone' : 'Telepon'}</span>
                  <span className="rp-ent-contact-val">
                    <span>+62 821-8988-5080</span>
                    <span className="rp-ent-contact-ext" aria-hidden="true">&#8599;</span>
                  </span>
                </a>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rp-ent-contact-row"
                >
                  <span className="rp-ent-contact-label">
                    <span className="rp-pulse-dot" aria-hidden="true" />
                    WhatsApp
                  </span>
                  <span className="rp-ent-contact-val">
                    <span>+62 821-8988-5080</span>
                    <span className="rp-ent-contact-ext" aria-hidden="true">&#8599;</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
