import { create } from 'zustand';
import type { LanguageCode } from '@types/language.types';
import { secureGet, secureSet } from '@utils/secureStorage';

const LANG_KEY = 'suudi_language';

interface LanguageState {
  language:       LanguageCode;
  isHydrated:     boolean;
  setLanguage:    (lang: LanguageCode) => Promise<void>;
  hydrateLanguage:() => Promise<void>;
}

export const useLanguageStore = create<LanguageState>((set) => ({
  language:    'en',
  isHydrated:  false,

  hydrateLanguage: async () => {
    const saved = await secureGet(LANG_KEY);
    set({ language: (saved as LanguageCode) ?? 'en', isHydrated: true });
  },

  setLanguage: async (lang) => {
    await secureSet(LANG_KEY, lang);
    set({ language: lang });
  },
}));
