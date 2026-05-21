import { Link } from 'react-router-dom';
import FadeIn from '../components/FadeIn';
import MissionCard from '../components/MissionCard';
import { useProgress } from '../hooks/useProgress';
import { MISSIONS } from '../utils/progress';

export default function Home() {
  const { percent, allMissionsComplete } = useProgress();

  return (
    <>
      <section className="hero-noise -mx-4 px-4 py-20 md:py-28 lg:-mx-8 lg:px-8">
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <FadeIn>
            <p className="text-xs uppercase tracking-[0.35em] text-ink-gold">Equip Your Superpower</p>
            <h1 className="mt-4 font-display text-5xl leading-tight tracking-wide text-ink-text md:text-7xl">
              Every Hero Needs a{' '}
              <span className="gold-shimmer">Secret Weapon.</span>
            </h1>
            <p className="mt-6 text-lg text-ink-text/80 md:text-xl">
              Claude AI is yours. Learn to use it and reclaim{' '}
              <span className="font-semibold text-ink-gold">40%</span> of your day.
            </p>
            <Link to="/mission-1" className="btn-gold mt-10 animate-glow">
              Begin Your Training
            </Link>
          </FadeIn>
        </div>
      </section>

      <FadeIn className="mx-auto max-w-3xl text-center">
        <p className="text-ink-text/75 leading-relaxed">
          At BLACK INK, every employee is a Superhero. Busywork is the villain — scattered emails,
          bloated notes, slide decks that eat your afternoon. Claude is the ally that never tires:
          your new secret weapon for drafting, summarizing, researching, and thinking faster. This HQ
          training unlocks the workflows that put 40% of your day back in your hands.
        </p>
      </FadeIn>

      <FadeIn className="mt-16" delay={100}>
        <div className="card-mission mx-auto max-w-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl tracking-wide text-ink-text">Command Dashboard</h2>
              <p className="text-sm text-ink-text/50">Overall training completion</p>
            </div>
            <div className="text-right">
              <p className="font-display text-5xl text-ink-gold">{percent}%</p>
              <p className="text-xs uppercase tracking-wider text-ink-text/40">Complete</p>
            </div>
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-ink-black">
            <div
              className="h-full rounded-full bg-ink-gold transition-all duration-700 shadow-gold"
              style={{ width: `${percent}%` }}
            />
          </div>
          {allMissionsComplete() && (
            <Link to="/quiz" className="btn-gold mt-6 w-full text-center">
              Enter Field Certification
            </Link>
          )}
        </div>
      </FadeIn>

      <FadeIn className="mt-16" delay={200}>
        <h2 className="mb-8 text-center font-display text-3xl tracking-wide text-ink-gold">
          Mission Briefings
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MISSIONS.map((mission) => (
            <MissionCard key={mission.id} mission={mission} />
          ))}
        </div>
      </FadeIn>

      <FadeIn className="mt-12 text-center" delay={300}>
        <Link
          to="/vault"
          className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-ink-gold hover:underline"
        >
          Enter The Vault — Resources & Live Demo →
        </Link>
      </FadeIn>
    </>
  );
}
