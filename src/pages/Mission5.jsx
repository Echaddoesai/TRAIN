import FadeIn from '../components/FadeIn';
import MissionLayout from '../components/MissionLayout';
import PromptBuilder from '../components/PromptBuilder';

const principles = [
  { title: 'Role', desc: 'Tell Claude who it is ("senior BLACK INK consultant").' },
  { title: 'Task', desc: 'One clear deliverable per prompt when possible.' },
  { title: 'Context', desc: 'Paste samples, constraints, and audience.' },
  { title: 'Format', desc: 'Bullets, table, email, slide list — be explicit.' },
  { title: 'Quality bar', desc: 'Length, tone, and what to avoid.' },
];

const mistakes = [
  { mistake: 'Too vague', fix: 'Add audience, length, and example tone' },
  { mistake: 'Kitchen-sink prompt', fix: 'Split into steps: outline → draft → polish' },
  { mistake: 'No examples', fix: 'Paste a redacted prior email or slide titles' },
  { mistake: 'Ignoring policy', fix: 'Strip confidential IDs and unreleased figures' },
];

const miniQuiz = [
  {
    question: 'The sharpest prompts include…',
    options: ['Role, task, context, and format', 'A single emoji', 'Nothing but "go"', 'Only the word "professional"'],
    correct: 0,
    explanation: 'Structure is your power — vague in, vague out.',
  },
  {
    question: 'A kitchen-sink prompt should be…',
    options: ['Split into steps', 'Made longer', 'Sent twice', 'Avoided by adding more jargon'],
    correct: 0,
    explanation: 'Break complex work into outline → draft → refine.',
  },
  {
    question: 'Your prompt is best described as…',
    options: ['Your power — invest in it', 'Optional decoration', 'Only for IT', 'A one-time lottery'],
    correct: 0,
    explanation: 'Mission 05 mantra: sharper prompts, stronger Superheroes.',
  },
];

export default function Mission5() {
  return (
    <MissionLayout
      id={5}
      title="Master Your Craft: Prompt Writing"
      framing="Your prompt is your power. The sharper it is, the stronger you are."
      readTime="15 min"
      miniQuiz={miniQuiz}
    >
      <FadeIn>
        <div className="card-mission">
          <h2 className="font-display text-2xl text-ink-gold">Anatomy of a Great Prompt</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p) => (
              <div key={p.title} className="rounded-lg border border-ink-gold/20 bg-ink-black p-4">
                <h3 className="font-display text-lg text-ink-gold">{p.title}</h3>
                <p className="mt-1 text-sm text-ink-text/70">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>

      <FadeIn>
        <PromptBuilder />
      </FadeIn>

      <FadeIn>
        <h2 className="font-display text-2xl text-ink-text">Common Mistakes & Fixes</h2>
        <div className="mt-4 space-y-3">
          {mistakes.map((row) => (
            <div key={row.mistake} className="card-mission grid gap-2 sm:grid-cols-2">
              <p>
                <span className="text-red-400">Mistake:</span> {row.mistake}
              </p>
              <p>
                <span className="text-ink-gold">Fix:</span> {row.fix}
              </p>
            </div>
          ))}
        </div>
      </FadeIn>
    </MissionLayout>
  );
}
