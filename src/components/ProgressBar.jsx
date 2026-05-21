import { useProgress } from '../hooks/useProgress';

export default function ProgressBar({ compact = false }) {
  const { percent } = useProgress();

  return (
    <div className={compact ? 'w-full max-w-[140px]' : 'w-full'}>
      {!compact && (
        <div className="mb-1 flex justify-between text-xs text-ink-text/60">
          <span>Training Progress</span>
          <span className="font-semibold text-ink-gold">{percent}%</span>
        </div>
      )}
      <div className="h-2 overflow-hidden rounded-full bg-ink-charcoal">
        <div
          className="h-full rounded-full bg-gradient-to-r from-ink-gold/80 to-ink-gold transition-all duration-700 ease-out shadow-gold"
          style={{ width: `${percent}%` }}
        />
      </div>
      {compact && (
        <p className="mt-1 text-right text-[10px] font-semibold text-ink-gold">{percent}%</p>
      )}
    </div>
  );
}
