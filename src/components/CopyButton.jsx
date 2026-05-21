import { useState } from 'react';

export default function CopyButton({ text, label = 'Copy' }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="mt-2 text-xs font-semibold uppercase tracking-wider text-ink-gold hover:underline"
    >
      {copied ? 'Copied!' : label}
    </button>
  );
}
