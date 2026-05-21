import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import FadeIn from '../components/FadeIn';
import QuizCard from '../components/QuizCard';
import BadgeDisplay from '../components/BadgeDisplay';
import { certificationQuiz } from '../utils/quizData';
import { setQuizPassed, allMissionsComplete } from '../utils/progress';

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [passed, setPassed] = useState(false);
  const [name, setName] = useState('');

  const missionsReady = allMissionsComplete();

  useEffect(() => {
    if (finished && passed) {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFD700', '#F5F5F5', '#0A0A0A'],
      });
      setQuizPassed(true);
    }
  }, [finished, passed]);

  const handleSubmit = () => {
    if (selected === null || showResult) return;
    const q = certificationQuiz[index];
    const isCorrect = selected === q.correct;
    const newScore = score + (isCorrect ? 1 : 0);
    setScore(newScore);
    setShowResult(true);

    setTimeout(() => {
      if (index < certificationQuiz.length - 1) {
        setIndex((i) => i + 1);
        setSelected(null);
        setShowResult(false);
      } else {
        const didPass = newScore >= 7;
        setPassed(didPass);
        setFinished(true);
        if (!didPass) setQuizPassed(false);
      }
    }, 1800);
  };

  const retry = () => {
    setIndex(0);
    setSelected(null);
    setShowResult(false);
    setScore(0);
    setFinished(false);
    setPassed(false);
  };

  if (!missionsReady) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <FadeIn>
          <h1 className="font-display text-4xl text-ink-gold">Field Certification Locked</h1>
          <p className="mt-4 text-ink-text/70">
            Complete all five mission briefings before entering the certification exam.
          </p>
          <Link to="/" className="btn-gold mt-8 inline-block">
            Return to HQ
          </Link>
        </FadeIn>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <FadeIn>
          {passed ? (
            <>
              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.3em] text-ink-gold">Certification Unlocked</p>
                <h1 className="mt-2 font-display text-5xl text-ink-text">You Passed.</h1>
                <p className="mt-2 text-ink-text/70">
                  Score: {score}/{certificationQuiz.length} — BLACK INK Certified Superhero
                </p>
              </div>
              <div className="mt-8">
                <label className="block text-center text-sm text-ink-text/50">
                  Enter your name for the badge (optional)
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mx-auto mt-2 block w-full max-w-xs rounded-lg border border-ink-gold/30 bg-ink-card px-4 py-2 text-center text-ink-text"
                  />
                </label>
              </div>
              <div className="mt-10">
                <BadgeDisplay name={name || 'Certified Superhero'} />
              </div>
            </>
          ) : (
            <div className="card-mission text-center">
              <h1 className="font-display text-4xl text-ink-text">Return to Base</h1>
              <p className="mt-4 text-ink-text/70">Review & Retry</p>
              <p className="mt-2 text-ink-gold">
                Score: {score}/{certificationQuiz.length} — Need 70% (7/10) to certify
              </p>
              <button type="button" onClick={retry} className="btn-gold mt-8">
                Retry Certification
              </button>
              <Link
                to="/"
                className="mt-4 block text-sm text-ink-text/50 hover:text-ink-gold"
              >
                Review Mission Briefings
              </Link>
            </div>
          )}
        </FadeIn>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <FadeIn>
        <p className="text-xs uppercase tracking-[0.3em] text-ink-gold">Field Certification</p>
        <h1 className="font-display text-4xl tracking-wide text-ink-text md:text-5xl">
          Knowledge Check
        </h1>
        <p className="mt-2 text-ink-text/60">
          10 questions across all missions · Pass at 70% · Immediate feedback
        </p>
        <p className="mt-4 text-sm text-ink-gold">
          Current score: {score} / {certificationQuiz.length}
        </p>
      </FadeIn>

      <FadeIn className="mt-8">
        <QuizCard
          question={certificationQuiz[index].question}
          options={certificationQuiz[index].options}
          selected={selected}
          onSelect={setSelected}
          showResult={showResult}
          correctIndex={certificationQuiz[index].correct}
          explanation={certificationQuiz[index].explanation}
          questionNumber={index + 1}
          total={certificationQuiz.length}
        />
        {!showResult && (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={selected === null}
            className="btn-gold mt-6 w-full disabled:opacity-40"
          >
            Submit Answer
          </button>
        )}
      </FadeIn>
    </div>
  );
}
