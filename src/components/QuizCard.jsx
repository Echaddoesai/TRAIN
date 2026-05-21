export default function QuizCard({
  question,
  options,
  selected,
  onSelect,
  showResult,
  correctIndex,
  explanation,
  questionNumber,
  total,
}) {
  return (
    <div className="card-mission">
      <p className="mb-2 text-xs uppercase tracking-wider text-ink-gold/70">
        Question {questionNumber} of {total}
      </p>
      <h3 className="font-display text-2xl tracking-wide text-ink-text">{question}</h3>

      <div className="mt-6 space-y-3">
        {options.map((opt, i) => {
          let stateClass =
            'border-ink-gold/20 hover:border-ink-gold/50 hover:bg-ink-gold/5';

          if (showResult) {
            if (i === correctIndex) {
              stateClass = 'border-green-500/60 bg-green-500/10';
            } else if (i === selected && i !== correctIndex) {
              stateClass = 'border-red-500/60 bg-red-500/10';
            } else {
              stateClass = 'border-ink-gold/10 opacity-60';
            }
          } else if (selected === i) {
            stateClass = 'border-ink-gold bg-ink-gold/15';
          }

          return (
            <button
              key={opt}
              type="button"
              disabled={showResult}
              onClick={() => onSelect(i)}
              className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-all ${stateClass}`}
            >
              <span className="mr-2 font-semibold text-ink-gold">
                {String.fromCharCode(65 + i)}.
              </span>
              {opt}
            </button>
          );
        })}
      </div>

      {showResult && explanation && (
        <p className="mt-4 rounded-lg border border-ink-gold/20 bg-ink-charcoal p-4 text-sm text-ink-text/80">
          {explanation}
        </p>
      )}
    </div>
  );
}
