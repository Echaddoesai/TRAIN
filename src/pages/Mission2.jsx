import FadeIn from '../components/FadeIn';
import MissionLayout from '../components/MissionLayout';

const useCases = [
  'Drafting client emails with the right tone and structure',
  'Summarizing meeting notes into decisions and action items',
  'Building report sections from raw findings',
  'Creating slide outlines with narrative flow',
  'Producing research briefs from public sources and notes',
];

const beforeAfter = [
  { task: 'Client follow-up email', before: '2 hrs', after: '20 min' },
  { task: 'Workshop notes → summary', before: '90 min', after: '15 min' },
  { task: 'Research brief (first draft)', before: '4 hrs', after: '45 min' },
  { task: '12-slide deck outline', before: '3 hrs', after: '30 min' },
];

const miniQuiz = [
  {
    question: 'What is the core mindset for using Claude at BLACK INK?',
    options: ['Work harder, longer hours', 'Work with better intel and less busywork', 'Avoid all client contact', 'Let AI send emails without review'],
    correct: 1,
    explanation: 'The best superheroes don\'t work harder — they work with better intel.',
  },
  {
    question: 'Which is a high-impact consulting use case?',
    options: ['Summarizing meeting notes', 'Ordering lunch', 'Choosing office paint', 'Resetting passwords only'],
    correct: 0,
    explanation: 'Meeting summaries alone save hours and improve team alignment every week.',
  },
  {
    question: 'After Claude drafts, what should you always do?',
    options: ['Publish immediately', 'Review, refine, and apply your judgment', 'Delete the draft', 'Forward to the client unchanged'],
    correct: 1,
    explanation: 'You remain the Superhero — Claude accelerates, you certify quality.',
  },
];

export default function Mission2() {
  return (
    <MissionLayout
      id={2}
      title="Deploy Your Power: Claude in the BLACK INK Workflow"
      framing="The best superheroes don't work harder — they work with better intel."
      readTime="10 min"
      miniQuiz={miniQuiz}
    >
      <FadeIn>
        <div className="card-mission">
          <h2 className="font-display text-2xl text-ink-gold">Real Consulting Use Cases</h2>
          <ul className="mt-4 space-y-2">
            {useCases.map((item) => (
              <li key={item} className="flex gap-3 text-ink-text/80">
                <span className="text-ink-gold">◆</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>

      <FadeIn>
        <h2 className="mb-4 font-display text-2xl text-ink-text">Mission Reports: Before / After</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {beforeAfter.map((row) => (
            <div key={row.task} className="card-mission">
              <p className="text-xs uppercase tracking-wider text-ink-gold/70">Mission Report</p>
              <h3 className="mt-2 font-semibold text-ink-text">{row.task}</h3>
              <div className="mt-4 flex justify-between text-sm">
                <span className="text-ink-text/50">
                  Before Claude: <strong className="text-red-400/90">{row.before}</strong>
                </span>
                <span className="text-ink-gold">
                  After Claude: <strong>{row.after}</strong>
                </span>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>

      <FadeIn>
        <div className="card-mission">
          <h2 className="font-display text-2xl text-ink-gold">Daily Workflow — Where Claude Plugs In</h2>
          <div className="mt-6 overflow-x-auto">
            <div className="flex min-w-[600px] flex-col gap-4 md:flex-row md:items-stretch">
              {['Morning Intel', 'Client Work', 'Internal Sync', 'Deliverables', 'EOD Wrap'].map(
                (stage, i) => (
                  <div key={stage} className="flex flex-1 flex-col items-center">
                    <div className="w-full rounded-lg border border-ink-gold/30 bg-ink-black p-4 text-center">
                      <p className="font-display text-lg text-ink-gold">{stage}</p>
                      <p className="mt-2 text-xs text-ink-text/60">
                        {i === 0 && 'Summarize overnight emails & news'}
                        {i === 1 && 'Draft comms, prep talking points'}
                        {i === 2 && 'Turn notes → actions'}
                        {i === 3 && 'Reports, slides, briefs'}
                        {i === 4 && 'Status update for leadership'}
                      </p>
                    </div>
                    {i < 4 && (
                      <span className="my-2 hidden text-ink-gold md:block">→</span>
                    )}
                  </div>
                )
              )}
            </div>
          </div>
          <p className="mt-6 text-center text-sm text-ink-text/50">
            Claude sits at every stage — you provide context, Claude accelerates output.
          </p>
        </div>
      </FadeIn>
    </MissionLayout>
  );
}
