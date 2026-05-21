import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import FadeIn from './FadeIn';
import QuizCard from './QuizCard';
import { useProgress } from '../hooks/useProgress';
import { isMissionUnlocked } from '../utils/progress';

export default function MissionLayout({
  id,
  title,
  framing,
  readTime,
  children,
  miniQuiz,
}) {
  const { isMissionComplete, completeMission } = useProgress();
  const unlocked = isMissionUnlocked(id);
  const complete = isMissionComplete(id);

  const [quizIndex, setQuizIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [passed, setPassed] = useState(false);

  if (!unlocked) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = () => {
    if (selected === null || showResult) return;
    const q = miniQuiz[quizIndex];
    const isCorrect = selected === q.correct;
    const newCorrect = correctCount + (isCorrect ? 1 : 0);
    setCorrectCount(newCorrect);
    setShowResult(true);

    setTimeout(() => {
      if (quizIndex < miniQuiz.length - 1) {
        setQuizIndex((i) => i + 1);
        setSelected(null);
        setShowResult(false);
      } else {
        const didPass = newCorrect >= 2;
        setPassed(didPass);
        setQuizFinished(true);
        if (didPass) completeMission(id);
      }
    }, 1600);
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 lg:px-8">
      <FadeIn>
        <span className="inline-block rounded border border-ink-gold/50 bg-ink-gold/10 px-3 py-1 font-display text-sm tracking-widest text-ink-gold">
          Mission {String(id).padStart(2, '0')}
        </span>
        <h1 className="mt-4 font-display text-4xl tracking-wide text-ink-text md:text-5xl">{title}</h1>
        <p className="mt-2 text-lg italic text-ink-gold/90">&ldquo;{framing}&rdquo;</p>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-ink-text/50">
          <span>{readTime} read</span>
          {complete && (
            <span className="flex items-center gap-1 text-ink-gold">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Mission Complete
            </span>
          )}
        </div>
      </FadeIn>

      <div className="mt-10 space-y-8">{children}</div>

      {miniQuiz && !complete && !quizFinished && (
        <FadeIn className="mt-12">
          <h2 className="mb-6 font-display text-2xl text-ink-gold">Mission Check — 3 Questions</h2>
          <QuizCard
            question={miniQuiz[quizIndex].question}
            options={miniQuiz[quizIndex].options}
            selected={selected}
            onSelect={setSelected}
            showResult={showResult}
            correctIndex={miniQuiz[quizIndex].correct}
            explanation={miniQuiz[quizIndex].explanation}
            questionNumber={quizIndex + 1}
            total={miniQuiz.length}
          />
          {!showResult && (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={selected === null}
              className="btn-gold mt-4 disabled:opacity-40"
            >
              Submit Answer
            </button>
          )}
        </FadeIn>
      )}

      {quizFinished && !complete && (
        <FadeIn className="mt-8">
          <div className="card-mission text-center">
            {passed ? (
              <p className="font-semibold text-ink-gold">Mission cleared. Next briefing unlocked.</p>
            ) : (
              <>
                <p className="text-ink-text/80">
                  Score {correctCount}/{miniQuiz.length} — review the briefing and retry (need 2+ correct).
                </p>
                <button
                  type="button"
                  className="btn-gold mt-4"
                  onClick={() => {
                    setQuizIndex(0);
                    setSelected(null);
                    setShowResult(false);
                    setCorrectCount(0);
                    setQuizFinished(false);
                    setPassed(false);
                  }}
                >
                  Retry Mission Check
                </button>
              </>
            )}
          </div>
        </FadeIn>
      )}

      <FadeIn className="mt-12 flex flex-wrap gap-4">
        {id > 1 && (
          <Link
            to={`/mission-${id - 1}`}
            className="rounded border border-ink-gold/30 px-5 py-2 text-sm text-ink-text/70 hover:border-ink-gold hover:text-ink-gold"
          >
            ← Previous Mission
          </Link>
        )}
        {complete && id < 5 && (
          <Link to={`/mission-${id + 1}`} className="btn-gold">
            Next Mission →
          </Link>
        )}
        {complete && id === 5 && (
          <Link to="/quiz" className="btn-gold">
            Field Certification →
          </Link>
        )}
      </FadeIn>
    </article>
  );
}
