import { useProgressStore } from '@store/progressStore';

export const useProgress = () => {
  const { completedModules, completeModule, isCompleted, isUnlocked } = useProgressStore();
  return { completedModules, completeModule, isCompleted, isUnlocked };
};
