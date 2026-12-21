import { useState, useEffect, useCallback } from 'react';
import type { AgeBand, CharacterId, ProgressState, WeatherSceneId } from '../types';

const STORAGE_KEY = 'astewil_edu_progress_v1';
const LEGACY_STORAGE_KEY = 'adey_edu_progress_v1';

const INITIAL_PROGRESS: ProgressState = {
  stars: 0,
  completedScenarios: {},
  completedLessons: [],
  bestQuizScore: {},
  quizAttempts: 0,
  triedGabi: false,
  unlockedAchievements: [],
  selectedCharacter: 'selam',
  soundEnabled: true,
};

function computeAchievements(next: ProgressState): string[] {
  const badges = new Set(next.unlockedAchievements);
  if (next.completedScenarios['cold-highlands']) badges.add('highland-explorer');
  if (next.completedScenarios['sunny-neighborhood']) badges.add('sun-smart');
  if (next.completedScenarios['rainy-kiremt']) badges.add('rain-ready');
  if (next.triedGabi) badges.add('cultural-pride');
  if (next.completedLessons.length >= 3) badges.add('curious-reader');
  if (next.stars >= 15) badges.add('astewil-champion');
  return Array.from(badges);
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ProgressState>;
        const achievements = (parsed.unlockedAchievements ?? []).map((id) =>
          id === 'adey-champion' ? 'astewil-champion' : id
        );
        return { ...INITIAL_PROGRESS, ...parsed, unlockedAchievements: achievements };
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  const recordScenarioComplete = useCallback((sceneId: WeatherSceneId, earnedStars: number) => {
    setProgress((prev) => {
      const prevBest = prev.completedScenarios[sceneId] ?? 0;
      const starGain = earnedStars > prevBest ? earnedStars - prevBest : 0;
      const updated: ProgressState = {
        ...prev,
        stars: prev.stars + starGain,
        completedScenarios: {
          ...prev.completedScenarios,
          [sceneId]: Math.max(prevBest, earnedStars),
        },
      };
      updated.unlockedAchievements = computeAchievements(updated);
      return updated;
    });
  }, []);

  const markGabiTried = useCallback(() => {
    setProgress((prev) => {
      if (prev.triedGabi) return prev;
      const updated: ProgressState = { ...prev, triedGabi: true };
      updated.unlockedAchievements = computeAchievements(updated);
      return updated;
    });
  }, []);

  const completeLesson = useCallback((lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      const updated: ProgressState = {
        ...prev,
        stars: prev.stars + 2,
        completedLessons: [...prev.completedLessons, lessonId],
      };
      updated.unlockedAchievements = computeAchievements(updated);
      return updated;
    });
  }, []);

  const recordQuizResult = useCallback((ageBand: AgeBand, correctCount: number) => {
    setProgress((prev) => {
      const prevBest = prev.bestQuizScore[ageBand] ?? 0;
      const gain = correctCount > prevBest ? correctCount - prevBest : 0;
      const updated: ProgressState = {
        ...prev,
        stars: prev.stars + gain,
        quizAttempts: prev.quizAttempts + 1,
        bestQuizScore: {
          ...prev.bestQuizScore,
          [ageBand]: Math.max(prevBest, correctCount),
        },
      };
      updated.unlockedAchievements = computeAchievements(updated);
      return updated;
    });
  }, []);

  const setCharacter = useCallback((char: CharacterId) => {
    setProgress((prev) => ({ ...prev, selectedCharacter: char }));
  }, []);

  const toggleSound = useCallback(() => {
    setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(INITIAL_PROGRESS);
  }, []);

  return {
    progress,
    recordScenarioComplete,
    markGabiTried,
    completeLesson,
    recordQuizResult,
    setCharacter,
    toggleSound,
    resetProgress,
  };
}
