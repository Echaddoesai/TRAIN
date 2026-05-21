export default function BadgeDisplay({ name = 'Superhero' }) {
  return (
    <div className="relative mx-auto max-w-md animate-badge-pulse">
      <div className="rounded-2xl border-2 border-ink-gold bg-gradient-to-br from-ink-charcoal to-ink-black p-8 text-center shadow-gold-lg">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border-2 border-ink-gold bg-ink-gold/10">
          <svg className="h-10 w-10 text-ink-gold" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7-6.3-4.6L5.7 21l2.3-7-6-4.6h7.6L12 2z" />
          </svg>
        </div>
        <p className="text-xs uppercase tracking-[0.3em] text-ink-gold">Certified</p>
        <h2 className="mt-2 font-display text-3xl tracking-wider text-ink-text">
          BLACK INK
        </h2>
        <p className="mt-1 font-display text-xl gold-shimmer">Certified Superhero</p>
        <p className="mt-4 text-sm text-ink-text/60">
          Claude AI Field Operations · Equip Your Superpower
        </p>
        <p className="mt-6 rounded-lg border border-ink-gold/30 bg-ink-black/50 py-2 text-sm font-semibold text-ink-gold">
          {name}
        </p>
        <p className="mt-4 text-[10px] text-ink-text/40">
          Screenshot this badge to share with your squad lead
        </p>
      </div>
    </div>
  );
}
