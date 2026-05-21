import { useState, useEffect, useCallback } from 'react';
import {
  getProgress,
  getCompletionPercent,
  isMissionComplete,
  isMissionUnlocked,
  completeMission,
  allMissionsComplete,
} from '../utils/progress';

export function useProgress() {
  const [progress, setProgress] = useState(getProgress);
  const [percent, setPercent] = useState(getCompletionPercent);

  const refresh = useCallback(() => {
    setProgress(getProgress());
    setPercent(getCompletionPercent());
  }, []);

  useEffect(() => {
    const handler = () => refresh();
    window.addEventListener('blackink-progress', handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener('blackink-progress', handler);
      window.removeEventListener('storage', handler);
    };
  }, [refresh]);

  return {
    progress,
    percent,
    refresh,
    isMissionComplete,
    isMissionUnlocked,
    completeMission,
    allMissionsComplete,
  };
}
