import React from 'react';
import { useLanguage } from '../../context/language-context';

/** BP-01 Retail: kotak paket isometrik + garis ukur + label RESI·JX0921 + rute putus-putus jade */
export function RetailBlueprintVisual() {
  const { locale } = useLanguage();
  const isEn = locale === 'en';
  return (
    <svg
      viewBox="0 0 220 170"
      style={{ height: '10rem', width: 'auto', maxWidth: '100%' }}
      fill="none"
      aria-hidden="true"
    >
      <g stroke="var(--rp-svg-stroke)" strokeOpacity="0.3" strokeWidth="1">
        <path d="M60 60 L105 38 L150 60 L105 82 Z" />
        <path d="M60 60 V112 L105 134 V82" />
        <path d="M150 60 V112 L105 134" />
        <path d="M82 49 L127 71 V90" stroke="var(--rp-jade)" strokeOpacity="0.85" />
      </g>
      <g stroke="var(--rp-svg-stroke)" strokeOpacity="0.2">
        <path d="M50 60 V112" />
        <path d="M46 60 H54 M46 112 H54" />
      </g>
      <text
        x="22"
        y="90"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        fontSize="8"
        fill="var(--rp-mist)"
        letterSpacing="1"
      >
        52
      </text>
      <path
        d="M150 112 C185 112 180 150 208 150"
        stroke="var(--rp-jade)"
        strokeOpacity="0.85"
        className="rp-bp-flow"
      />
      <circle cx="208" cy="150" r="4" fill="var(--rp-jade)" />
      <text
        x="146"
        y="30"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        fontSize="8"
        fill="var(--rp-mist)"
        letterSpacing="1"
      >
        {isEn ? 'TRACK·JX0921' : 'RESI·JX0921'}
      </text>
    </svg>
  );
}

/** BP-02 Finance: corong 3 tingkat horizontal menyempit menuju ACCOUNT MANAGER */
export function FinanceBlueprintVisual() {
  const { locale } = useLanguage();
  const isEn = locale === 'en';
  return (
    <svg viewBox="0 0 260 120" className="my-8 w-full" fill="none" aria-hidden="true">
      <g stroke="var(--rp-svg-stroke)" strokeOpacity="0.24">
        <path d="M10 14 H250" />
        <path d="M45 44 H215" />
        <path d="M85 74 H175" />
      </g>
      <path
        d="M10 14 L120 104 M250 14 L140 104"
        stroke="var(--rp-svg-stroke)"
        strokeOpacity="0.14"
        strokeDasharray="2 4"
      />
      <path d="M120 104 H140" stroke="var(--rp-jade)" strokeWidth="2" />
      <circle cx="130" cy="104" r="5" fill="var(--rp-jade)" />
      <g
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        fontSize="8"
        fill="var(--rp-mist)"
        letterSpacing="1"
      >
        <text x="10" y="9">{isEn ? '100 LEADS' : '100 LEAD'}</text>
        <text x="45" y="39">{isEn ? '32 QUALIFIED' : '32 TERKUALIFIKASI'}</text>
        <text x="85" y="69">{isEn ? '8 PRIORITY' : '8 PRIORITAS'}</text>
        <text x="148" y="107" fill="var(--rp-jade)">&#8594; ACCOUNT MANAGER</text>
      </g>
    </svg>
  );
}

/** BP-03 Education: toga geometris + busur jangka R=90 + tali toga jade */
export function EducationBlueprintVisual() {
  return (
    <svg viewBox="0 0 260 130" className="my-8 w-full" fill="none" aria-hidden="true">
      <path
        d="M40 110 A90 90 0 0 1 220 110"
        stroke="var(--rp-svg-stroke)"
        strokeOpacity="0.14"
        strokeDasharray="2 5"
      />
      <path d="M70 110 A60 60 0 0 1 190 110" stroke="var(--rp-svg-stroke)" strokeOpacity="0.1" />
      <g stroke="var(--rp-svg-stroke)" strokeOpacity="0.35">
        <path d="M130 30 L190 54 L130 78 L70 54 Z" />
        <path d="M95 64 V88 C110 100 150 100 165 88 V64" />
      </g>
      <path d="M190 54 V86" stroke="var(--rp-jade)" strokeOpacity="0.85" />
      <circle cx="190" cy="90" r="4" fill="var(--rp-jade)" />
      <circle cx="130" cy="110" r="2" fill="var(--rp-svg-stroke)" fillOpacity="0.4" />
      <text
        x="200"
        y="40"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        fontSize="8"
        fill="var(--rp-mist)"
        letterSpacing="1"
      >
        R=90
      </text>
    </svg>
  );
}

/** BP-04 Healthcare: garis EKG jade melintasi titik kalender + kotak H-1 + PENGINGAT TERKIRIM */
export function HealthcareBlueprintVisual() {
  const { locale } = useLanguage();
  const isEn = locale === 'en';
  const cols = [40, 100, 160, 220, 280, 340, 400, 460, 520];
  return (
    <svg viewBox="0 0 600 120" className="my-8 w-full" fill="none" aria-hidden="true">
      <g fill="var(--rp-svg-stroke)" fillOpacity="0.16">
        {cols.map((x) => (
          <React.Fragment key={x}>
            <circle cx={x} cy={20} r={2} />
            <circle cx={x} cy={100} r={2} />
          </React.Fragment>
        ))}
      </g>
      <path
        d="M0 60 H200 L218 60 L230 24 L246 98 L260 42 L272 60 H380 L392 60 L400 48 L408 60 H600"
        stroke="var(--rp-jade)"
        strokeWidth="1.5"
        className="rp-bp-trace"
      />
      <rect
        x="380"
        y="6"
        width="44"
        height="28"
        rx="6"
        stroke="var(--rp-jade)"
        strokeOpacity="0.65"
      />
      <text
        x="390"
        y="24"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        fontSize="9"
        fill="var(--rp-jade)"
      >
        {isEn ? 'D-1' : 'H-1'}
      </text>
      <text
        x="436"
        y="24"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        fontSize="8"
        fill="var(--rp-mist)"
        letterSpacing="1"
      >
        {isEn ? 'REMINDER SENT' : 'PENGINGAT TERKIRIM'}
      </text>
    </svg>
  );
}
