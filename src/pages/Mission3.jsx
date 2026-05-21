import FadeIn from '../components/FadeIn';
import MissionLayout from '../components/MissionLayout';
import CopyButton from '../components/CopyButton';

const steps = [
  { n: '1', title: 'Go to claude.ai', desc: 'Click Sign Up and use your work email if your org allows it.' },
  { n: '2', title: 'Verify your account', desc: 'Complete email verification and set a strong password.' },
  { n: '3', title: 'Open a new chat', desc: 'The main window is where you send prompts and receive responses.' },
  { n: '4', title: 'Explore the sidebar', desc: 'Chat history, Projects, and settings live on the left.' },
  { n: '5', title: 'Choose your model', desc: 'Sonnet balances speed and quality for daily consulting work.' },
  { n: '6', title: 'Send your first prompt', desc: 'Start simple — one clear task with context.' },
];

const heroCode = [
  'Give role, task, format, and length',
  'Paste relevant context (non-confidential samples)',
  'Ask for bullet options before polishing',
  'Iterate: "shorter," "more executive," "add risks"',
];

const rookieMistakes = [
  'One-word prompts like "write email"',
  'Pasting client secrets or unreleased data',
  'Accepting first draft without reading',
  'Never specifying audience or tone',
];

const examplePrompts = [
  {
    label: 'First email draft',
    text: 'Draft a professional follow-up email to a client after a strategy workshop. Tone: confident and warm. Under 180 words. Include: thank you, 3 key takeaways, and a proposed next step for a working session next week.',
  },
  {
    label: 'Notes cleanup',
    text: 'Turn these meeting notes into: (1) 3-sentence executive summary, (2) decisions, (3) action items with owners. Notes: [paste here]',
  },
];

const miniQuiz = [
  {
    question: 'Where do you create a Claude account?',
    options: ['claude.ai', 'Only via IT ticket', 'Blackink.com only', 'Not needed'],
    correct: 0,
    explanation: 'Mission walkthrough starts at claude.ai — the primary web interface.',
  },
  {
    question: 'Which is Hero Code?',
    options: ['Specify role, task, and format', 'Say "help" only', 'Skip context', 'Never revise output'],
    correct: 0,
    explanation: 'Structured prompts are your suit fitting — precision matters.',
  },
  {
    question: 'Which is a Rookie Mistake?',
    options: ['Iterating on tone', 'Pasting confidential unreleased data', 'Asking for bullet options', 'Setting word limits'],
    correct: 1,
    explanation: 'Follow BLACK INK data policy — never paste what you wouldn\'t email externally.',
  },
];

export default function Mission3() {
  return (
    <MissionLayout
      id={3}
      title="Suit Up: Getting Started with Claude"
      framing="Every suit needs a first fitting. Here's yours."
      readTime="12 min"
      miniQuiz={miniQuiz}
    >
      <FadeIn>
        <h2 className="font-display text-2xl text-ink-gold">Step-by-Step Setup</h2>
        <div className="mt-6 space-y-4">
          {steps.map((s) => (
            <div key={s.n} className="card-mission flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink-gold font-display text-xl text-ink-gold">
                {s.n}
              </span>
              <div>
                <h3 className="font-semibold text-ink-text">{s.title}</h3>
                <p className="text-sm text-ink-text/70">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>

      <FadeIn>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card-mission border-green-500/30">
            <h3 className="font-display text-xl text-green-400">Hero Code</h3>
            <ul className="mt-4 space-y-2 text-sm text-ink-text/80">
              {heroCode.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-green-400">✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card-mission border-red-500/30">
            <h3 className="font-display text-xl text-red-400">Rookie Mistakes</h3>
            <ul className="mt-4 space-y-2 text-sm text-ink-text/80">
              {rookieMistakes.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-red-400">✗</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </FadeIn>

      <FadeIn>
        <h2 className="font-display text-2xl text-ink-gold">Copyable Example Prompts</h2>
        {examplePrompts.map((ex) => (
          <div key={ex.label} className="card-mission mt-4">
            <p className="text-xs uppercase tracking-wider text-ink-gold">{ex.label}</p>
            <pre className="mt-2 whitespace-pre-wrap text-sm text-ink-text/80">{ex.text}</pre>
            <CopyButton text={ex.text} />
          </div>
        ))}
      </FadeIn>
    </MissionLayout>
  );
}
