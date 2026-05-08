import { create } from 'zustand';
import type { FontSize, AppSettings } from '@types/settings.types';
import { secureGet, secureSet } from '@utils/secureStorage';

const SETTINGS_KEY = 'suudi_settings';

const defaults: AppSettings = {
  language:      'en',
  fontSize:      'medium',
  highContrast:  false,
  autoPlayAudio: true,
};

interface SettingsState extends AppSettings {
  isHydrated:        boolean;
  hydrateSettings:   () => Promise<void>;
  setFontSize:       (size: FontSize) => Promise<void>;
  setHighContrast:   (val: boolean)   => Promise<void>;
  setAutoPlayAudio:  (val: boolean)   => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  ...defaults,
  isHydrated: false,

  hydrateSettings: async () => {
    const saved = await secureGet(SETTINGS_KEY);
    const parsed: AppSettings = saved ? JSON.parse(saved) : defaults;
    set({ ...parsed, isHydrated: true });
  },

  _save: async () => {
    const { isHydrated, hydrateSettings, _save, setFontSize, setHighContrast, setAutoPlayAudio, ...settings } = get() as any;
    await secureSet(SETTINGS_KEY, JSON.stringify(settings));
  },

  setFontSize: async (fontSize) => {
    set({ fontSize });
    await (get() as any)._save();
  },
  setHighContrast: async (highContrast) => {
    set({ highContrast });
    await (get() as any)._save();
  },
  setAutoPlayAudio: async (autoPlayAudio) => {
    set({ autoPlayAudio });
    await (get() as any)._save();
  },
}));
