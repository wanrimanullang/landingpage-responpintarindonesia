import React from 'react';
import { Reveal } from '../components/scroll-animations';

const VARIANTS = [
  { variant: 'fade' as const, label: 'fade', desc: 'Muncul perlahan tanpa perpindahan posisi.' },
  { variant: 'slide-up' as const, label: 'slide-up', desc: 'Naik halus 36px dari bawah saat masuk viewport.' },
  { variant: 'slide-down' as const, label: 'slide-down', desc: 'Turun halus dari atas saat masuk viewport.' },
  { variant: 'slide-left' as const, label: 'slide-left', desc: 'Masuk dari sisi kanan menuju posisi asal.' },
  { variant: 'slide-right' as const, label: 'slide-right', desc: 'Masuk dari sisi kiri menuju posisi asal.' },
  { variant: 'scale-in' as const, label: 'scale-in', desc: 'Membesar perlahan dari scale 0.9 ke 1.' },
  { variant: 'unfold' as const, label: 'unfold', desc: 'Terbuka horizontal dengan clip-path inset + scaleX.' },
  { variant: 'unfold-y' as const, label: 'unfold-y', desc: 'Terbuka vertikal dengan clip-path inset + scaleY.' },
];

export default function DemoScrollPage() {
  return (
    <main className="min-h-screen bg-[#0B0C0E] text-[#E9EBEF] pt-28 pb-32 overflow-x-clip">
      <div className="landing-container max-w-5xl mx-auto px-6 space-y-24">
        {/* Header Demo */}
        <header className="space-y-4 border-b border-white/10 pb-10">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.16em] text-[#8FE3B0]">
            Scroll Animation System · Sandbox
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Demo Sistem Animasi Berbasis Scroll
          </h1>
          <p className="text-[#AEB4BD] max-w-2xl text-base leading-relaxed">
            Halaman ini menampilkan setiap efek secara bertahap agar mudah diuji di desktop, mobile, dan mode{' '}
            <code className="text-[#8FE3B0]">prefers-reduced-motion</code> sebelum diterapkan ke halaman utama.
          </p>
        </header>

        {/* Efek 1: Scroll Reveal — Semua Varian */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#8FE3B0]">
              Efek 01 · Scroll Reveal
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">
              8 Varian Reveal (Fade, Slide, Scale, Unfold)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VARIANTS.map((item) => (
              <Reveal key={item.variant} variant={item.variant} duration={0.75}>
                <div className="rounded-2xl border border-white/10 bg-[#111214] p-6 space-y-2 h-full">
                  <span className="inline-block font-mono text-xs px-2.5 py-1 rounded bg-[#8FE3B0]/10 text-[#8FE3B0]">
                    variant=&quot;{item.label}&quot;
                  </span>
                  <h3 className="text-lg font-semibold text-[#E9EBEF] pt-1">
                    Contoh Kartu {item.label}
                  </h3>
                  <p className="text-sm text-[#AEB4BD] leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Efek 1b: Stagger Group */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#8FE3B0]">
              Efek 01b · Stagger Children
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Stagger 100ms Antar Kartu (once=true)
            </h2>
          </div>

          <Reveal
            variant="slide-up"
            stagger={0.1}
            duration={0.75}
            className="grid grid-cols-1 md:grid-cols-4 gap-5"
          >
            {[1, 2, 3, 4].map((num) => (
              <div
                key={num}
                className="rounded-2xl border border-white/10 bg-[#111214] p-6 space-y-2"
              >
                <span className="font-mono text-xs text-[#8FE3B0]">0{num}</span>
                <h3 className="text-base font-semibold">Item Stagger {num}</h3>
                <p className="text-xs text-[#AEB4BD]">
                  Muncul berurutan 100ms setelah kartu sebelumnya.
                </p>
              </div>
            ))}
          </Reveal>
        </section>

        {/* Efek 1c: Repeatable (once=false) */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#8FE3B0]">
              Efek 01c · Repeatable
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Animasi Berulang (once=false)
            </h2>
          </div>
          <Reveal variant="unfold" once={false} duration={0.8}>
            <div className="rounded-2xl border border-[#8FE3B0]/30 bg-[#111214] p-8">
              <p className="text-base text-[#E9EBEF]">
                Blok ini memakai <code className="text-[#8FE3B0]">once=&#123;false&#125;</code> sehingga akan membalik animasi saat di-scroll ke atas dan memutar ulang saat masuk viewport lagi.
              </p>
            </div>
          </Reveal>
        </section>

        {/* Placeholder untuk Efek 2 - 5 di langkah berikutnya */}
        <section className="rounded-2xl border border-dashed border-white/15 p-8 text-center text-sm text-[#636B76] font-mono">
          Efek 02 (Curtain Reveal) · Efek 03 (Sticky Stack) · Efek 04 (Clip-Path) · Efek 05 (Scrollytelling) akan ditambahkan bertahap setelah konfirmasi Anda.
        </section>
      </div>
    </main>
  );
}
