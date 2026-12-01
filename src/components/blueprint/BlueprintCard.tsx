import React from 'react';

interface BlueprintCardProps {
  className?: string;
  children: React.ReactNode;
}

/**
 * Kartu kertas cetak biru dengan grid 22px internal, 4 tanda siku arsitektur,
 * dan spotlight hover jade yang mengikuti posisi kursor.
 */
export function BlueprintCard({ className = '', children }: BlueprintCardProps) {
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      onPointerMove={handlePointerMove}
      className={`rp-bp-card ${className}`}
    >
      <div className="rp-bp-ticks" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      {children}
    </article>
  );
}
