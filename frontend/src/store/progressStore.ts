import { create } from 'zustand';
import { secureGet, secureSet } from '@utils/secureStorage';

const PROGRESS_KEY = 'suudi_module_progress';

interface ProgressState {
  completedModules: string[];
  isHydrated:       boolean;
  completeModule:   (moduleId: string) => Promise<void>;
  isCompleted:      (moduleId: string) => boolean;
  isUnlocked:       (moduleId: string, order: number) => boolean;
  hydrateProgress:  () => Promise<void>;
}

export const useProgressStore = create<ProgressState>((set, get) => ({
  completedModules: [],
  isHydrated:       false,

  hydrateProgress: async () => {
    const saved = await secureGet(PROGRESS_KEY);
    const parsed: string[] = saved ? JSON.parse(saved) : [];
    set({ completedModules: parsed, isHydrated: true });
  },

  completeModule: async (moduleId) => {
    const current = get().completedModules;
    if (current.includes(moduleId)) return;
    const updated = [...current, moduleId];
    await secureSet(PROGRESS_KEY, JSON.stringify(updated));
    set({ completedModules: updated });
  },

  isCompleted: (moduleId) => get().completedModules.includes(moduleId),

  isUnlocked: (moduleId, order) => {
    if (order === 1) return true;
    return get().completedModules.length >= order - 1;
  },
}));
