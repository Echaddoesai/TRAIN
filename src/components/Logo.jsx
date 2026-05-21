export default function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3C8.5 3 6 7 6 10.5c0 3.5 1.8 7 6 10.5 4.2-3.5 6-7 6-10.5C18 7 15.5 3 12 3z"
          fill="#FFD700"
        />
      </svg>
      <span className="font-display text-xl tracking-[0.2em] text-ink-text">BLACK INK</span>
    </div>
  );
}
