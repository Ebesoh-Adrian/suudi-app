import { useLanguageStore } from '@store/languageStore';
import { useI18n } from '@i18n/index';

export const useLanguage = () => {
  const { language, setLanguage } = useLanguageStore();
  const t = useI18n(language);
  return { language, setLanguage, t };
};
