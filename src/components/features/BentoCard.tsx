import React from 'react';

interface BentoCardProps {
  numeral: string;
  numeralSize?: 'md' | 'lg' | 'xl';
  className?: string;
  children: React.ReactNode;
}

/**
 * Kartu arsitektural dengan 4 corner ticks, angka Romawi outline, dan spotlight hover mengikuti kursor.
 */
export function BentoCard({
  numeral,
  numeralSize = 'md',
  className = '',
  children,
}: BentoCardProps) {
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  const numeralSizeClass =
    numeralSize === 'xl'
      ? 'rp-numeral-xl'
      : numeralSize === 'lg'
      ? 'rp-numeral-lg'
      : 'rp-numeral-md';

  return (
    <article
      onPointerMove={handlePointerMove}
      className={`rp-bento-card ${className}`}
    >
      <div className="rp-bento-ticks" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <span className={`rp-bento-numeral ${numeralSizeClass}`} aria-hidden="true">
        {numeral}
      </span>
      {children}
    </article>
  );
}
