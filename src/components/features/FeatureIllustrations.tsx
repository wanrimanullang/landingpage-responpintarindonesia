import React from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/language-context';

/** 01 — Unified Inbox: 4 kanal (WA, IG, TG, WEB) mengalir ke titik jade berdenyut dengan orbit putus-putus */
export function UnifiedInboxVisual() {
  return (
    <svg
      viewBox="0 0 520 230"
      className="my-6 w-full"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="rp-bento-core" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="var(--rp-jade)" stopOpacity="0.45" />
          <stop offset="1" stopColor="var(--rp-jade)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rp-bento-beam-l" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--rp-svg-stroke)" stopOpacity="0.12" />
          <stop offset="1" stopColor="var(--rp-jade)" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id="rp-bento-beam-r" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="var(--rp-svg-stroke)" stopOpacity="0.12" />
          <stop offset="1" stopColor="var(--rp-jade)" stopOpacity="0.75" />
        </linearGradient>
      </defs>

      <g stroke="var(--rp-svg-stroke)" strokeOpacity="0.1">
        <circle cx="260" cy="115" r="48" />
        <circle cx="260" cy="115" r="86" />
      </g>
      <circle
        cx="260"
        cy="115"
        r="112"
        stroke="var(--rp-svg-stroke)"
        strokeOpacity="0.16"
        strokeDasharray="2 7"
        className="rp-drift"
      />

      <g strokeWidth="1">
        <path d="M40 40 C150 40 170 115 248 115" stroke="url(#rp-bento-beam-l)" />
        <path d="M40 190 C150 190 170 115 248 115" stroke="url(#rp-bento-beam-l)" />
        <path d="M480 40 C370 40 350 115 272 115" stroke="url(#rp-bento-beam-r)" />
        <path d="M472 190 C370 190 350 115 272 115" stroke="url(#rp-bento-beam-r)" />
      </g>

      <circle cx="260" cy="115" r="60" fill="url(#rp-bento-core)" />
      <circle cx="260" cy="115" r="6" fill="var(--rp-jade)" />
      <circle cx="260" cy="115" r="6" stroke="var(--rp-jade)" className="rp-pulse-ring" />

      <g
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        fontSize="10"
        letterSpacing="2"
        fill="var(--rp-mist)"
      >
        <g>
          <rect x="2" y="28" width="38" height="24" rx="12" stroke="var(--rp-svg-stroke)" strokeOpacity="0.2" />
          <text x="12" y="44">WA</text>
        </g>
        <g>
          <rect x="2" y="178" width="38" height="24" rx="12" stroke="var(--rp-svg-stroke)" strokeOpacity="0.2" />
          <text x="14" y="194">IG</text>
        </g>
        <g>
          <rect x="480" y="28" width="38" height="24" rx="12" stroke="var(--rp-svg-stroke)" strokeOpacity="0.2" />
          <text x="490" y="44">TG</text>
        </g>
        <g>
          <rect x="472" y="178" width="46" height="24" rx="12" stroke="var(--rp-svg-stroke)" strokeOpacity="0.2" />
          <text x="480" y="194">WEB</text>
        </g>
      </g>
    </svg>
  );
}

/** 02 — Official API: lingkaran konsentris + busur jade berputar + centang jade */
export function OfficialApiVisual() {
  return (
    <div className="my-8 grid place-items-center">
      <svg viewBox="0 0 220 180" style={{ height: '11rem', width: 'auto' }} fill="none" aria-hidden="true">
        <g stroke="var(--rp-svg-stroke)" strokeOpacity="0.1">
          <circle cx="110" cy="90" r="84" />
          <circle cx="110" cy="90" r="64" />
        </g>
        <circle
          cx="110"
          cy="90"
          r="84"
          stroke="var(--rp-jade)"
          strokeOpacity="0.6"
          strokeDasharray="40 488"
          strokeLinecap="round"
          className="rp-drift"
        />
        <circle
          cx="110"
          cy="90"
          r="40"
          fill="var(--rp-jade)"
          fillOpacity="0.1"
          stroke="var(--rp-jade)"
          strokeOpacity="0.5"
        />
        <path
          d="M94 91 l11 11 l22 -24"
          stroke="var(--rp-jade)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/** 03 — Routing: 1 node kiri bercabang ke 3 node agen dengan titik jade round-robin */
export function RoutingVisual() {
  const prefersReduced = useReducedMotion();

  return (
    <svg viewBox="0 0 260 130" className="my-7 w-full" fill="none" aria-hidden="true">
      <g stroke="var(--rp-svg-stroke)" strokeOpacity="0.16">
        <path id="rp-route-1" d="M30 65 C110 65 120 22 220 22" />
        <path id="rp-route-2" d="M30 65 L220 65" />
        <path id="rp-route-3" d="M30 65 C110 65 120 108 220 108" />
      </g>

      {!prefersReduced ? (
        <>
          <circle r="3" fill="var(--rp-jade)">
            <animateMotion dur="3.6s" repeatCount="indefinite">
              <mpath href="#rp-route-1" />
            </animateMotion>
          </circle>
          <circle r="3" fill="var(--rp-jade)">
            <animateMotion dur="3.6s" begin="1.2s" repeatCount="indefinite">
              <mpath href="#rp-route-2" />
            </animateMotion>
          </circle>
          <circle r="3" fill="var(--rp-jade)">
            <animateMotion dur="3.6s" begin="2.4s" repeatCount="indefinite">
              <mpath href="#rp-route-3" />
            </animateMotion>
          </circle>
        </>
      ) : (
        <>
          <circle cx="135" cy="36" r="3" fill="var(--rp-jade)" />
          <circle cx="135" cy="65" r="3" fill="var(--rp-jade)" />
          <circle cx="135" cy="94" r="3" fill="var(--rp-jade)" />
        </>
      )}

      <circle cx="30" cy="65" r="9" fill="var(--rp-surface)" stroke="var(--rp-jade)" strokeOpacity="0.75" />
      <g fill="var(--rp-surface)" stroke="var(--rp-svg-stroke)" strokeOpacity="0.28">
        <circle cx="230" cy="22" r="10" />
        <circle cx="230" cy="65" r="10" />
        <circle cx="230" cy="108" r="10" />
      </g>
    </svg>
  );
}

/** 04 — Quick Action: 3 baris command monospace dengan baris tengah aktif jade */
export function QuickActionVisual() {
  const { locale } = useLanguage();
  const isEn = locale === 'en';
  return (
    <div className="rp-cmd-list" aria-hidden="true">
      <div className="rp-cmd-row">
        <span>{isEn ? '/pricing' : '/harga'}</span>
        <span style={{ fontSize: '10px' }}>&#8984;1</span>
      </div>
      <div className="rp-cmd-row rp-cmd-row-active">
        <span>{isEn ? '/shipping-rates' : '/ongkir-jabodetabek'}</span>
        <span style={{ fontSize: '10px' }}>&#9166;</span>
      </div>
      <div className="rp-cmd-row">
        <span>{isEn ? '/store-hours' : '/jam-buka'}</span>
        <span style={{ fontSize: '10px' }}>&#8984;3</span>
      </div>
    </div>
  );
}

/** 05 — CRM Sync: avatar inisial + nama pelanggan + timeline order + ringkasan */
export function CrmSyncVisual() {
  const { locale } = useLanguage();
  const isEn = locale === 'en';
  return (
    <div className="rp-crm-box" aria-hidden="true">
      <div className="rp-crm-profile">
        <div className="rp-crm-avatar">S</div>
        <div>
          <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--rp-heading)' }}>Sari Wulandari</div>
          <div
            style={{
              fontFamily: 'var(--rp-font-mono)',
              fontSize: '10px',
              textTransform: 'uppercase',
              letterSpacing: '0.18em',
              color: 'var(--rp-muted)',
            }}
          >
            {isEn ? 'Customer since 2023' : 'Pelanggan sejak 2023'}
          </div>
        </div>
      </div>

      <div className="rp-crm-timeline">
        <div className="rp-crm-line" />
        <span className="rp-crm-dot" style={{ opacity: 0.55 }} />
        <span className="rp-crm-dot" style={{ opacity: 0.65 }} />
        <span className="rp-crm-dot" style={{ opacity: 0.8 }} />
        <span className="rp-crm-dot" style={{ opacity: 0.95 }} />
        <span className="rp-crm-dot-active" />
      </div>

      <div
        style={{
          marginTop: '0.6rem',
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: 'var(--rp-font-mono)',
          fontSize: '10px',
          color: 'var(--rp-muted)',
        }}
      >
        <span>{isEn ? '12 orders' : '12 order'}</span>
        <span style={{ color: 'var(--rp-jade)', fontWeight: 500 }}>Rp 4,2 jt</span>
      </div>
    </div>
  );
}

/** 06 — Analytics Chart: grafik garis jade dengan area gradien + label jam 08:00–20:00 */
export function AnalyticsChartVisual() {
  return (
    <div aria-hidden="true">
      <svg
        viewBox="0 0 800 120"
        className="w-full"
        style={{ height: '120px' }}
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="rp-bento-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--rp-jade)" stopOpacity="0.22" />
            <stop offset="1" stopColor="var(--rp-jade)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="var(--rp-svg-stroke)" strokeOpacity="0.07">
          <path d="M0 30H800M0 60H800M0 90H800" />
        </g>
        <path
          d="M0 95 C60 90 90 70 140 74 S230 98 290 80 S380 40 440 50 S540 82 600 58 S700 18 800 22 V120 H0Z"
          fill="url(#rp-bento-area)"
        />
        <path
          d="M0 95 C60 90 90 70 140 74 S230 98 290 80 S380 40 440 50 S540 82 600 58 S700 18 800 22"
          stroke="var(--rp-jade)"
          strokeWidth="1.5"
        />
        <circle cx="800" cy="22" r="4" fill="var(--rp-jade)" />
      </svg>
      <div className="rp-chart-times">
        <span>08:00</span>
        <span>12:00</span>
        <span>16:00</span>
        <span>20:00</span>
      </div>
    </div>
  );
}
