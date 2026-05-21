# BLACK INK — Superhero Training HQ

Internal employee training site for **BLACK INK** consulting staff: learn to use Claude AI to cut busywork and reclaim ~40% of your day.

**Tagline:** Equip Your Superpower.

## Features

- Dark premium UI (jet black + electric gold)
- Five mission briefings with comprehension quizzes
- Progressive unlock via `localStorage`
- Global progress bar on every page
- Field Certification (10-question exam, 70% pass)
- **The Vault** — docs, printable field guide, FAQ, live Claude demo

## Quick Start

```bash
cd black-ink-training
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Anthropic API (Live Demo in The Vault)

The **Talk to Your Ally** widget calls the Anthropic Messages API (`claude-sonnet-4-20250514`, `max_tokens: 1000`).

1. Copy the example env file:

   ```bash
   cp .env.example .env
   ```

2. Add your API key from [console.anthropic.com](https://console.anthropic.com/):

   ```
   VITE_ANTHROPIC_API_KEY=sk-ant-...
   ```

3. Restart the dev server (`npm run dev`).

During development, Vite proxies `/api/anthropic` → `https://api.anthropic.com` so the browser avoids CORS. The proxy injects your API key from `.env` on the server side.

> **Security:** Never commit `.env` or expose production API keys in client bundles. For production hosting, use a backend proxy instead of embedding keys in the frontend.

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  pages/       Home, Mission1–5, Quiz, Vault
  components/  Navbar, ProgressBar, MissionCard, QuizCard, PromptBuilder, ChatDemo, BadgeDisplay
  hooks/       useProgress
  utils/       progress, quizData
```

## Tech Stack

- React 19 + Vite
- React Router DOM
- Tailwind CSS (custom black/gold theme in `tailwind.config.js`)
- localStorage progress persistence
- canvas-confetti on certification pass

## License

Internal use — BLACK INK.
