import { useEffect, useRef } from 'react';

export default function BadgeDisplay({ name = 'Superhero' }) {
  const dateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="relative mx-auto max-w-md animate-badge-pulse">
      {/* Outer glow ring */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-ink-gold/30 via-ink-gold/10 to-ink-gold/30 blur-sm" />

      <div className="relative rounded-2xl border-2 border-ink-gold bg-gradient-to-br from-ink-charcoal via-ink-black to-ink-charcoal p-8 text-center shadow-gold-lg">
        {/* Top decoration */}
        <div className="mb-6 flex items-center gap-3">
          <div className="flex-1 h-px bg-ink-gold/30" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-ink-gold/60">Certified</span>
          <div className="flex-1 h-px bg-ink-gold/30" />
        </div>

        {/* Star badge icon */}
        <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full border-2 border-ink-gold bg-gradient-to-br from-ink-gold/20 to-ink-gold/5 shadow-gold">
          <svg className="h-12 w-12 text-ink-gold" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7-6.3-4.6L5.7 21l2.3-7-6-4.6h7.6L12 2z" />
          </svg>
        </div>

        <h2 className="font-display text-4xl tracking-[0.15em] text-ink-text">BLACK INK</h2>
        <p className="mt-1 font-display text-2xl gold-shimmer">Certified Superhero</p>
        <p className="mt-3 text-xs uppercase tracking-[0.25em] text-ink-text/50">
          Claude AI Field Operations
        </p>

        {/* Name plate */}
        <div className="mt-6 rounded-lg border border-ink-gold/40 bg-ink-black/60 py-3 px-4">
          <p className="text-lg font-semibold text-ink-gold">{name}</p>
        </div>

        {/* Bottom metadata */}
        <div className="mt-5 flex items-center justify-between text-[10px] text-ink-text/30 uppercase tracking-wider">
          <span>Equip Your Superpower</span>
          <span>{dateStr}</span>
        </div>

        <p className="mt-4 text-[10px] text-ink-text/30">
          Screenshot this badge to share with your squad lead
        </p>
      </div>
    </div>
  );
}
