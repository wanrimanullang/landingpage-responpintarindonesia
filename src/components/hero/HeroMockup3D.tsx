import React, { useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const CONVERSATIONS = [
  { name: 'Budi Santoso', preview: 'Nomor resi #RP-9921?', badge: 'WA', active: true },
  { name: 'Rina Ayu', preview: 'Ready ukuran M kak?', badge: 'IG', active: false },
  { name: 'PT Sinar Jaya', preview: 'Minta penawaran B2B', badge: 'TG', active: false },
  { name: 'Pengunjung #41', preview: 'Jam operasional?', badge: 'WEB', active: false },
];

/**
 * Mockup Omnichannel Desk 3D interaktif:
 * - Default miring halus rotateY(-9deg) rotateX(4deg) + melayang naik-turun 9s.
 * - Mengikuti gerakan pointer/sentuhan secara 3D (device tilt + parallax kartu melayang).
 * - Menghormati prefers-reduced-motion.
 */
export function HeroMockup3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [tilt, setTilt] = useState({ rx: 4, ry: -9, px: 0, py: 0 });
  const [isTracking, setIsTracking] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    setTilt({
      rx: 4 - normY * 7,
      ry: -9 + normX * 8,
      px: normX * 10,
      py: normY * 8,
    });
    setIsTracking(true);
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 4, ry: -9, px: 0, py: 0 });
    setIsTracking(false);
  };

  const tiltTransition = isTracking
    ? 'transform 0.14s ease-out'
    : 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="rp-hero-stage"
      aria-hidden="true"
    >
      <div className="rp-hero-stage-glow" />

      <div className="rp-hero-float">
        <div
          className="rp-hero-device"
          style={{
            transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
            transition: tiltTransition,
          }}
        >
          {/* Bar Atas Jendela */}
          <div className="rp-device-bar">
            <div className="rp-device-dots">
              <span />
              <span />
              <span />
            </div>
            <div
              style={{
                fontFamily: 'var(--rp-font-mono)',
                fontSize: '9px',
                textTransform: 'uppercase',
                letterSpacing: '0.22em',
                color: 'rgba(255,255,255,0.36)',
              }}
            >
              Omnichannel desk
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontFamily: 'var(--rp-font-mono)',
                fontSize: '9px',
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                color: 'rgba(62,224,161,0.85)',
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '9999px',
                  backgroundColor: '#3ee0a1',
                }}
              />
              4 kanal
            </div>
          </div>

          <div className="rp-device-body">
            {/* Sidebar 4 Percakapan (tersembunyi di mobile) */}
            <aside className="rp-device-sidebar">
              {CONVERSATIONS.map((c) => (
                <div
                  key={c.name}
                  className={`rp-conv-item ${c.active ? 'rp-conv-item-active' : ''}`}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '6px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '12px',
                        color: c.active ? '#ffffff' : 'rgba(255,255,255,0.7)',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {c.name}
                    </span>
                    <span
                      style={{
                        borderRadius: '4px',
                        padding: '1px 5px',
                        fontFamily: 'var(--rp-font-mono)',
                        fontSize: '8px',
                        backgroundColor: c.active
                          ? 'rgba(62,224,161,0.15)'
                          : 'rgba(255,255,255,0.06)',
                        color: c.active ? '#3ee0a1' : 'rgba(255,255,255,0.5)',
                      }}
                    >
                      {c.badge}
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: '4px',
                      fontSize: '11px',
                      color: c.active ? 'rgba(255,255,255,0.48)' : 'rgba(255,255,255,0.35)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {c.preview}
                  </div>
                </div>
              ))}
            </aside>

            {/* Thread Aktif */}
            <div className="rp-device-thread">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                  paddingBottom: '1rem',
                }}
              >
                <div>
                  <div style={{ fontSize: '13px', color: '#ffffff' }}>Budi Santoso</div>
                  <div
                    style={{
                      fontFamily: 'var(--rp-font-mono)',
                      fontSize: '9px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.18em',
                      color: 'rgba(255,255,255,0.36)',
                      marginTop: '2px',
                    }}
                  >
                    WhatsApp · +62 821-XXXX
                  </div>
                </div>
                <span
                  className="hidden sm:inline"
                  style={{
                    borderRadius: '9999px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    padding: '4px 10px',
                    fontFamily: 'var(--rp-font-mono)',
                    fontSize: '9px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    color: 'rgba(255,255,255,0.5)',
                  }}
                >
                  Agent: Sarah
                </span>
              </div>

              <div style={{ marginTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Pesan Pelanggan */}
                <div
                  className="rp-seq"
                  style={{
                    animationDelay: '0.4s',
                    maxWidth: '86%',
                    borderRadius: '16px',
                    borderTopLeftRadius: '6px',
                    backgroundColor: 'rgba(255,255,255,0.06)',
                    padding: '0.75rem 1rem',
                    fontSize: '12.5px',
                    lineHeight: 1.6,
                    color: 'rgba(255,255,255,0.82)',
                  }}
                >
                  Halo kak, mau tanya nomor resi untuk pesanan #RP-9921 kemarin sudah dikirim belum
                  ya?
                  <div
                    style={{
                      marginTop: '6px',
                      textAlign: 'right',
                      fontFamily: 'var(--rp-font-mono)',
                      fontSize: '9px',
                      color: 'rgba(255,255,255,0.32)',
                    }}
                  >
                    14:02
                  </div>
                </div>

                {/* Indikator Mengetik */}
                <div className="rp-typing-bubble">
                  <span className="rp-typing-dot" />
                  <span className="rp-typing-dot" />
                  <span className="rp-typing-dot" />
                </div>

                {/* Balasan Agen */}
                <div
                  className="rp-seq"
                  style={{
                    animationDelay: '2.8s',
                    marginLeft: 'auto',
                    maxWidth: '88%',
                    borderRadius: '16px',
                    borderTopRightRadius: '6px',
                    border: '1px solid rgba(62,224,161,0.25)',
                    backgroundColor: 'rgba(62,224,161,0.08)',
                    padding: '0.75rem 1rem',
                    fontSize: '12.5px',
                    lineHeight: 1.6,
                    color: 'rgba(255,255,255,0.92)',
                  }}
                >
                  Halo Pak Budi! Pesanan #RP-9921 sudah dikirim via J&amp;T, resi{' '}
                  <span style={{ fontFamily: 'var(--rp-font-mono)', color: '#3ee0a1' }}>
                    JT881928301
                  </span>
                  . Estimasi tiba besok siang ya 🙏
                  <div
                    style={{
                      marginTop: '6px',
                      textAlign: 'right',
                      fontFamily: 'var(--rp-font-mono)',
                      fontSize: '9px',
                      color: 'rgba(255,255,255,0.35)',
                    }}
                  >
                    14:02 · ✓✓
                  </div>
                </div>

                {/* Label Pill */}
                <div
                  className="rp-seq"
                  style={{
                    animationDelay: '3.4s',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                  }}
                >
                  <span
                    style={{
                      borderRadius: '9999px',
                      border: '1px solid rgba(62,224,161,0.32)',
                      padding: '4px 10px',
                      fontFamily: 'var(--rp-font-mono)',
                      fontSize: '9px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.15em',
                      color: '#3ee0a1',
                    }}
                  >
                    Auto-track J&amp;T
                  </span>
                  <span
                    style={{
                      borderRadius: '9999px',
                      border: '1px solid rgba(255,255,255,0.1)',
                      padding: '4px 10px',
                      fontFamily: 'var(--rp-font-mono)',
                      fontSize: '9px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.15em',
                      color: 'rgba(255,255,255,0.5)',
                    }}
                  >
                    CRM sync ✓
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Kartu Melayang Kiri Atas (Parallax mengikuti pointer) */}
      <div
        className="rp-seq rp-float-card-tl"
        style={{
          animationDelay: '0.2s',
          transform: prefersReduced
            ? undefined
            : `translate3d(${(-tilt.px * 0.7).toFixed(1)}px, ${(-tilt.py * 0.7).toFixed(1)}px, 0)`,
          transition: tiltTransition,
        }}
      >
        <span
          style={{
            display: 'grid',
            placeItems: 'center',
            width: '32px',
            height: '32px',
            borderRadius: '10px',
            backgroundColor: 'rgba(62,224,161,0.15)',
            fontFamily: 'var(--rp-font-mono)',
            fontSize: '9px',
            color: '#3ee0a1',
          }}
        >
          WA
        </span>
        <div>
          <div style={{ fontSize: '12px', color: '#ffffff' }}>Pesan baru masuk</div>
          <div
            style={{
              fontFamily: 'var(--rp-font-mono)',
              fontSize: '9px',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: 'rgba(255,255,255,0.4)',
            }}
          >
            Budi Santoso · 14:02
          </div>
        </div>
      </div>

      {/* Kartu Melayang Kanan Bawah (Parallax mengikuti pointer) */}
      <div
        className="rp-seq rp-float-card-br"
        style={{
          animationDelay: '3.8s',
          transform: prefersReduced
            ? undefined
            : `translate3d(${(tilt.px * 0.9).toFixed(1)}px, ${(tilt.py * 0.9).toFixed(1)}px, 0)`,
          transition: tiltTransition,
        }}
      >
        <div
          style={{
            fontFamily: 'var(--rp-font-mono)',
            fontSize: '9px',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: 'rgba(255,255,255,0.4)',
          }}
        >
          Waktu respon
        </div>
        <div
          style={{
            marginTop: '4px',
            fontFamily: 'var(--rp-font-sans)',
            fontSize: '1.9rem',
            fontWeight: 300,
            letterSpacing: '-0.04em',
            lineHeight: 1.05,
            color: '#ffffff',
          }}
        >
          24<span style={{ color: '#3ee0a1' }}>s</span>
        </div>
        <div
          style={{
            marginTop: '2px',
            fontFamily: 'var(--rp-font-mono)',
            fontSize: '9px',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            color: 'rgba(62,224,161,0.82)',
          }}
        >
          Delegasi otomatis
        </div>
      </div>
    </div>
  );
}
