import FadeIn from '../components/FadeIn';
import MissionLayout from '../components/MissionLayout';
import { mission1Quiz } from '../utils/quizData';

const capabilities = [
  { icon: '✍️', title: 'Writing', desc: 'Emails, reports, proposals — polished first drafts in minutes.' },
  { icon: '📋', title: 'Summarizing', desc: 'Condense meetings, research, and long docs into actionable intel.' },
  { icon: '📊', title: 'Analyzing', desc: 'Find patterns in data, feedback, and market notes.' },
  { icon: '💻', title: 'Coding', desc: 'Scripts, formulas, and automation for power users.' },
  { icon: '💡', title: 'Brainstorming', desc: 'Options, frameworks, and creative angles on demand.' },
];

export default function Mission1() {
  return (
    <MissionLayout
      id={1}
      title="Meet Your Ally: What is Claude?"
      framing="Every superhero starts by knowing their tools."
      readTime="8 min"
      miniQuiz={mission1Quiz}
    >
      <FadeIn>
        <div className="card-mission">
          <h2 className="font-display text-2xl text-ink-gold">What is Claude?</h2>
          <p className="mt-4 text-ink-text/80 leading-relaxed">
            Claude is Anthropic&apos;s AI assistant — built to be helpful, honest, and safe at work.
            Think of Claude as your always-on, never-tired ally in the field: it reads, reasons, and
            drafts alongside you while you stay in command of every deliverable.
          </p>
        </div>
      </FadeIn>

      <FadeIn>
        <div className="card-mission">
          <h2 className="font-display text-2xl text-ink-gold">Beyond a Basic Chatbot</h2>
          <ul className="mt-4 space-y-3 text-ink-text/80">
            <li className="flex gap-3">
              <span className="text-ink-gold">▸</span>
              Handles long documents and multi-step reasoning — not just Q&A snippets.
            </li>
            <li className="flex gap-3">
              <span className="text-ink-gold">▸</span>
              Adapts tone and format for consulting deliverables (executive-ready by default).
            </li>
            <li className="flex gap-3">
              <span className="text-ink-gold">▸</span>
              You iterate: refine, challenge, and sharpen outputs like a junior analyst who never sleeps.
            </li>
          </ul>
        </div>
      </FadeIn>

      <FadeIn>
        <h2 className="mb-6 font-display text-2xl text-ink-text">Core Capabilities</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {capabilities.map((cap) => (
            <div key={cap.title} className="card-mission flex gap-4">
              <span className="text-2xl">{cap.icon}</span>
              <div>
                <h3 className="font-display text-xl text-ink-gold">{cap.title}</h3>
                <p className="mt-1 text-sm text-ink-text/70">{cap.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </MissionLayout>
  );
}
