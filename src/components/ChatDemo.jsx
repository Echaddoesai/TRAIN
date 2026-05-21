import { useState } from 'react';

const MODEL = 'claude-sonnet-4-20250514';

export default function ChatDemo() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        "I'm your training ally. Ask me to draft an email, summarize notes, or outline slides — keep prompts professional and avoid confidential client data in this demo.",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg = { role: 'user', content: text };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);
    setError(null);

    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
    const useProxy = import.meta.env.DEV;
    const url = useProxy ? '/api/anthropic/v1/messages' : 'https://api.anthropic.com/v1/messages';

    try {
      const headers = {
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01',
      };
      if (!useProxy && apiKey) {
        headers['x-api-key'] = apiKey;
      } else if (!useProxy && !apiKey) {
        throw new Error('Add VITE_ANTHROPIC_API_KEY to your .env file to use the live demo.');
      }

      const apiMessages = nextMessages
        .filter((m, i) => !(i === 0 && m.role === 'assistant'))
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: MODEL,
          max_tokens: 1000,
          messages: apiMessages,
        }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error?.message || `API error (${res.status})`);
      }

      const data = await res.json();
      const reply = data.content?.[0]?.text || 'No response received.';
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card-mission overflow-hidden p-0">
      <div className="border-b border-ink-gold/20 bg-ink-charcoal px-6 py-4">
        <h3 className="font-display text-xl tracking-wide text-ink-gold">Talk to Your Ally</h3>
        <p className="text-xs text-ink-text/50">Live demo · {MODEL} · max 1000 tokens</p>
      </div>

      <div className="flex h-80 flex-col">
        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {messages.map((msg, i) => (
            <div
              key={`${msg.role}-${i}`}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-lg px-4 py-2 text-sm ${
                  msg.role === 'user'
                    ? 'bg-ink-gold/20 text-ink-text'
                    : 'border border-ink-gold/15 bg-ink-black text-ink-text/90'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <p className="text-xs text-ink-gold animate-pulse">Claude is thinking…</p>
          )}
        </div>

        {error && (
          <p className="border-t border-red-500/30 bg-red-500/10 px-4 py-2 text-xs text-red-300">
            {error}
          </p>
        )}

        <div className="flex gap-2 border-t border-ink-gold/20 p-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder="Try: Draft a concise follow-up email after a strategy workshop…"
            className="flex-1 rounded-lg border border-ink-gold/25 bg-ink-black px-4 py-2 text-sm text-ink-text placeholder:text-ink-text/30 focus:border-ink-gold focus:outline-none"
            disabled={loading}
          />
          <button type="button" onClick={send} disabled={loading} className="btn-gold shrink-0 px-4 py-2 text-xs">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
