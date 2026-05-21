import { useState } from 'react';
import FadeIn from '../components/FadeIn';
import ChatDemo from '../components/ChatDemo';

const faqs = [
  {
    q: 'Is client confidential data allowed in Claude?',
    a: 'Follow BLACK INK data policy. Use redacted samples in training. For client work, use approved accounts and never paste unreleased financials or PII unless explicitly cleared.',
  },
  {
    q: 'Which model should I use day-to-day?',
    a: 'Claude Sonnet balances speed and quality for emails, notes, and decks. Use Opus for the hardest reasoning tasks when latency is acceptable.',
  },
  {
    q: 'Why is the live demo not responding?',
    a: 'Add VITE_ANTHROPIC_API_KEY to a .env file in the project root and restart npm run dev. The dev server proxies requests to avoid CORS issues.',
  },
  {
    q: 'How do I unlock the next mission?',
    a: 'Complete the 3-question mission check at the bottom of each briefing (2+ correct). Progress saves automatically in your browser.',
  },
  {
    q: 'What does "40% of your day" mean?',
    a: 'It is our internal efficiency target when Claude is embedded in core workflows — not a guarantee, but a benchmark from before/after time studies on typical consulting tasks.',
  },
];

export default function Vault() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <FadeIn>
        <div className="hero-noise rounded-xl px-8 py-12 text-center">
          <div className="relative z-10">
            <p className="text-xs uppercase tracking-[0.35em] text-ink-gold">Secure Resource Room</p>
            <h1 className="mt-2 font-display text-5xl tracking-wide text-ink-text">The Vault</h1>
            <p className="mt-4 text-ink-text/70">
              HQ intel, field guides, and a live practice channel for your ally.
            </p>
          </div>
        </div>
      </FadeIn>

      <FadeIn className="mt-12">
        <h2 className="font-display text-2xl text-ink-gold">Official Intel</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <a
            href="https://docs.claude.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="card-mission block hover:scale-[1.02]"
          >
            <h3 className="font-display text-xl text-ink-text">Claude Documentation</h3>
            <p className="mt-2 text-sm text-ink-text/60">docs.claude.ai — API, features, and guides</p>
          </a>
          <a
            href="https://claude.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="card-mission block hover:scale-[1.02]"
          >
            <h3 className="font-display text-xl text-ink-text">Claude Web App</h3>
            <p className="mt-2 text-sm text-ink-text/60">claude.ai — your daily command interface</p>
          </a>
        </div>
      </FadeIn>

      <FadeIn className="mt-12">
        <h2 className="font-display text-2xl text-ink-gold">Field Guide</h2>
        <p className="mt-2 text-sm text-ink-text/60">
          Printable prompt cheat sheet for your desk or second monitor.
        </p>
        <a
          href="/field-guide.html"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold mt-4 inline-block"
        >
          Open Field Guide (Print)
        </a>
      </FadeIn>

      <FadeIn className="mt-12">
        <h2 className="font-display text-2xl text-ink-gold">Intel & Answers</h2>
        <div className="mt-4 space-y-2">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="card-mission overflow-hidden p-0">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-medium text-ink-text">{faq.q}</span>
                <span className="text-ink-gold">{openFaq === i ? '−' : '+'}</span>
              </button>
              {openFaq === i && (
                <p className="border-t border-ink-gold/10 px-6 pb-4 text-sm text-ink-text/70">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </FadeIn>

      <FadeIn className="mt-12">
        <ChatDemo />
      </FadeIn>
    </div>
  );
}
