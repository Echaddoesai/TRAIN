import { Link } from 'react-router-dom';
import FadeIn from '../components/FadeIn';
import MissionCard from '../components/MissionCard';
import { useProgress } from '../hooks/useProgress';
import { MISSIONS } from '../utils/progress';

export default function Home() {
  const { percent, allMissionsComplete } = useProgress();

  return (
    <>
      <section className="hero-noise -mx-4 px-4 py-24 md:py-32 lg:-mx-8 lg:px-8">
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <FadeIn>
            <p className="text-xs uppercase tracking-[0.4em] text-ink-gold/80 mb-2">BLACK INK Internal Training</p>
            <div className="inline-block rounded-full border border-ink-gold/30 bg-ink-gold/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-ink-gold mb-6">
              Equip Your Superpower
            </div>
            <h1 className="font-display text-5xl leading-tight tracking-wide text-ink-text md:text-7xl lg:text-8xl">
              Every Hero Needs a{' '}
              <span className="gold-shimmer">Secret Weapon.</span>
            </h1>
            <p className="mt-6 text-lg text-ink-text/75 md:text-xl max-w-2xl mx-auto">
              Claude AI is yours. Learn to use it and reclaim{' '}
              <span className="font-semibold text-ink-gold">40%</span> of your day.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link to="/mission-1" className="btn-gold animate-glow">
                Begin Your Training
              </Link>
              <Link
                to="/vault"
                className="rounded-md border border-ink-gold/30 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-ink-gold/80 transition-all hover:border-ink-gold hover:text-ink-gold"
              >
                Enter The Vault
              </Link>
            </div>
            <p className="mt-8 text-xs uppercase tracking-[0.3em] text-ink-text/30">
              5 Missions · Field Certification · Live AI Demo
            </p>
          </FadeIn>
        </div>
      </section>

      <FadeIn className="mt-14 mx-auto max-w-3xl text-center">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-px bg-ink-gold/20" />
          <span className="text-ink-gold/40 text-xs uppercase tracking-widest">HQ Briefing</span>
          <div className="flex-1 h-px bg-ink-gold/20" />
        </div>
        <p className="text-ink-text/70 leading-relaxed text-lg">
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
