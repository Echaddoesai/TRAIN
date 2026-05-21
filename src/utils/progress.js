const STORAGE_KEY = 'blackink_training_progress';

export const MISSIONS = [
  { id: 1, slug: 'mission-1', title: 'Meet Your Ally', subtitle: 'What is Claude?', path: '/mission-1', readTime: '8 min' },
  { id: 2, slug: 'mission-2', title: 'Deploy Your Power', subtitle: 'Claude in the Workflow', path: '/mission-2', readTime: '10 min' },
  { id: 3, slug: 'mission-3', title: 'Suit Up', subtitle: 'Getting Started', path: '/mission-3', readTime: '12 min' },
  { id: 4, slug: 'mission-4', title: 'Your Arsenal', subtitle: 'Tools & Features', path: '/mission-4', readTime: '10 min' },
  { id: 5, slug: 'mission-5', title: 'Master Your Craft', subtitle: 'Prompt Writing', path: '/mission-5', readTime: '15 min' },
];

export function getProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completed: [], quizPassed: false };
    return JSON.parse(raw);
  } catch {
    return { completed: [], quizPassed: false };
  }
}

export function saveProgress(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event('blackink-progress'));
}

export function isMissionComplete(id) {
  return getProgress().completed.includes(id);
}

export function isMissionUnlocked(id) {
  if (id === 1) return true;
  return isMissionComplete(id - 1);
}

export function completeMission(id) {
  const progress = getProgress();
  if (!progress.completed.includes(id)) {
    progress.completed = [...progress.completed, id].sort((a, b) => a - b);
    saveProgress(progress);
  }
}

export function setQuizPassed(passed) {
  const progress = getProgress();
  progress.quizPassed = passed;
  saveProgress(progress);
}

export function getCompletionPercent() {
  const { completed } = getProgress();
  const total = MISSIONS.length + 1;
  const quizDone = getProgress().quizPassed ? 1 : 0;
  return Math.round(((completed.length + quizDone) / total) * 100);
}

export function allMissionsComplete() {
  return MISSIONS.every((m) => isMissionComplete(m.id));
}
