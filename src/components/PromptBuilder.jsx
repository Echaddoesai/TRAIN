import { useState } from 'react';

const TASK_TYPES = {
  'client-email': {
    label: 'Client Email',
    template: `You are a senior consultant at BLACK INK. Draft a professional client email.

Context:
- Client: [NAME / COMPANY]
- Purpose: [e.g., follow-up, deliverable handoff, meeting request]
- Tone: [confident, warm, concise]
- Key points to include: [bullet list]

Constraints:
- Under 200 words
- Clear subject line suggestion
- End with a specific next step`,
  },
  'meeting-notes': {
    label: 'Meeting Notes Summary',
    template: `Summarize the following meeting notes for an internal BLACK INK team.

Include:
1. Executive summary (3 sentences max)
2. Key decisions
3. Action items (owner + deadline)
4. Open questions / risks

Meeting notes:
[PASTE NOTES HERE]`,
  },
  'research-brief': {
    label: 'Research Brief',
    template: `Create a one-page research brief on [TOPIC] for a consulting engagement.

Structure:
- Situation overview
- Market / competitive landscape (bullet points)
- 3–5 strategic implications for the client
- Recommended next steps for BLACK INK

Audience: [C-suite / VP / functional lead]
Assume we need this in 24 hours — prioritize clarity over volume.`,
  },
  'slide-outline': {
    label: 'Slide Deck Outline',
    template: `Build a slide outline for a [CLIENT] presentation on [TOPIC].

Requirements:
- 12–15 slides
- Each slide: title + 3 bullet talking points + speaker note (1 sentence)
- Story arc: problem → insight → recommendation → roadmap → ask
- Consulting tone: evidence-led, decisive, minimal jargon`,
  },
  'report-draft': {
    label: 'Report Section Draft',
    template: `Draft the "[SECTION NAME]" section of a consulting report.

Inputs:
- Engagement context: [1–2 sentences]
- Data / findings: [paste or summarize]
- Target length: [word count]

Output format:
- Section header
- Subsections with headers
- Bullets where appropriate
- Flag any gaps where we need more client data`,
  },
};

export default function PromptBuilder() {
  const [task, setTask] = useState('client-email');
  const [copied, setCopied] = useState(false);
  const template = TASK_TYPES[task].template;

  const copy = async () => {
    await navigator.clipboard.writeText(template);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="card-mission border-ink-gold/30">
      <h3 className="font-display text-2xl tracking-wide text-ink-gold">Interactive Prompt Builder</h3>
      <p className="mt-2 text-sm text-ink-text/70">
        Select your mission type — we generate a starter template you can customize.
      </p>

      <label className="mt-6 block text-xs uppercase tracking-wider text-ink-text/50">
        Task Type
        <select
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="mt-2 w-full rounded-lg border border-ink-gold/30 bg-ink-black px-4 py-3 text-ink-text focus:border-ink-gold focus:outline-none focus:ring-1 focus:ring-ink-gold"
        >
          {Object.entries(TASK_TYPES).map(([key, { label }]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <pre className="mt-4 max-h-64 overflow-auto rounded-lg border border-ink-gold/20 bg-ink-black p-4 text-xs leading-relaxed text-ink-text/90 whitespace-pre-wrap">
        {template}
      </pre>

      <button type="button" onClick={copy} className="btn-gold mt-4 w-full sm:w-auto">
        {copied ? 'Copied to Clipboard' : 'Copy Template'}
      </button>
    </div>
  );
}
