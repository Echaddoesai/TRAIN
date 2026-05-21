import { Link } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress';

export default function MissionCard({ mission }) {
  const { isMissionComplete, isMissionUnlocked } = useProgress();
  const complete = isMissionComplete(mission.id);
  const unlocked = isMissionUnlocked(mission.id);
  const locked = !unlocked;

  const CardWrapper = locked ? 'div' : Link;
  const wrapperProps = locked
    ? { className: 'block cursor-not-allowed opacity-50' }
    : { to: mission.path, className: 'block group' };

  return (
    <CardWrapper {...wrapperProps}>
      <article
        className={`card-mission relative h-full ${
          !locked ? 'group-hover:scale-[1.02]' : ''
        }`}
      >
        <div className="mb-4 flex items-start justify-between">
          <span className="rounded border border-ink-gold/40 bg-ink-gold/10 px-2 py-0.5 font-display text-sm tracking-wider text-ink-gold">
            Mission {String(mission.id).padStart(2, '0')}
          </span>
          {locked ? (
            <span className="text-ink-text/40" title="Locked">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          ) : complete ? (
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink-gold text-ink-black">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </span>
          ) : (
            <span className="h-2 w-2 rounded-full bg-ink-gold animate-pulse" />
          )}
        </div>

        <h3 className="font-display text-2xl tracking-wide text-ink-text group-hover:text-ink-gold transition-colors">
          {mission.title}
        </h3>
        <p className="mt-1 text-sm text-ink-text/60">{mission.subtitle}</p>
        <p className="mt-3 text-xs uppercase tracking-wider text-ink-gold/70">
          {locked ? 'Complete previous mission to unlock' : `${mission.readTime} briefing`}
        </p>
      </article>
    </CardWrapper>
  );
}
