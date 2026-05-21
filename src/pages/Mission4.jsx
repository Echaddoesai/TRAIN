import { useState } from 'react';
import FadeIn from '../components/FadeIn';
import MissionLayout from '../components/MissionLayout';

const arsenal = [
  { name: 'Projects', desc: 'Organize chats by client or workstream with shared context.', icon: '📁' },
  { name: 'File Uploads', desc: 'Drop PDFs, decks, and spreadsheets for analysis.', icon: '📎' },
  { name: 'Web Search', desc: 'Pull current public information into your briefing.', icon: '🌐' },
  { name: 'Memory / Context', desc: 'Claude remembers preferences within a project thread.', icon: '🧠' },
  { name: 'claude.ai', desc: 'Daily web app for chat, projects, and collaboration.', icon: '💬' },
  { name: 'API', desc: 'Integrate Claude into custom tools and automations.', icon: '⚡' },
  { name: 'Claude Code', desc: 'Terminal agent for dev-heavy and repo workflows.', icon: '🖥️' },
  { name: 'Claude in Chrome', desc: 'Browser assistant while you research and draft.', icon: '🔍' },
];

const environments = [
  { id: 'web', label: 'Web & Projects', items: arsenal.slice(0, 4) },
  { id: 'platforms', label: 'Platforms', items: arsenal.slice(4) },
];

const miniQuiz = [
  {
    question: 'Which feature lets you analyze a client PDF in chat?',
    options: ['File uploads', 'Screen saver', 'Fax mode', 'None'],
    correct: 0,
    explanation: 'Upload documents directly — always within data policy.',
  },
  {
    question: 'Projects are best for…',
    options: ['Random one-off jokes', 'Ongoing client or workstream context', 'Replacing CRM', 'Deleting email'],
    correct: 1,
    explanation: 'Projects keep context organized — like a mission folder in HQ.',
  },
  {
    question: 'Claude Code is aimed at…',
    options: ['Repo and developer workflows', 'Catering orders', 'Physical printing', 'HR payroll only'],
    correct: 0,
    explanation: 'Code is for technical Superheroes building automations and tools.',
  },
];

export default function Mission4() {
  const [tab, setTab] = useState('web');

  return (
    <MissionLayout
      id={4}
      title="Your Arsenal: Tools & Features"
      framing="Know your weapons. Use them well."
      readTime="10 min"
      miniQuiz={miniQuiz}
    >
      <FadeIn>
        <p className="text-ink-text/75">
          Your arsenal is more than chat. Know which weapon fits the mission — web app for daily
          consulting, API and Code for power users, Chrome for research in the flow.
        </p>
      </FadeIn>

      <FadeIn>
        <div className="flex gap-2 border-b border-ink-gold/20">
          {environments.map((env) => (
            <button
              key={env.id}
              type="button"
              onClick={() => setTab(env.id)}
              className={`px-4 py-2 text-sm uppercase tracking-wider transition-colors ${
                tab === env.id
                  ? 'border-b-2 border-ink-gold text-ink-gold'
                  : 'text-ink-text/50 hover:text-ink-text'
              }`}
            >
              {env.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {environments
            .find((e) => e.id === tab)
            ?.items.map((item) => (
              <div key={item.name} className="card-mission">
                <span className="text-3xl">{item.icon}</span>
                <h3 className="mt-3 font-display text-xl text-ink-gold">{item.name}</h3>
                <p className="mt-1 text-sm text-ink-text/70">{item.desc}</p>
              </div>
            ))}
        </div>
      </FadeIn>

      <FadeIn>
        <details className="card-mission group">
          <summary className="cursor-pointer font-display text-lg text-ink-gold list-none flex justify-between">
            Full Arsenal Inventory
            <span className="text-ink-text/40 group-open:rotate-180 transition-transform">▼</span>
          </summary>
          <ul className="mt-4 space-y-3">
            {arsenal.map((a) => (
              <li key={a.name} className="flex gap-3 text-sm text-ink-text/80">
                <span>{a.icon}</span>
                <span>
                  <strong className="text-ink-text">{a.name}</strong> — {a.desc}
                </span>
              </li>
            ))}
          </ul>
        </details>
      </FadeIn>
    </MissionLayout>
  );
}
