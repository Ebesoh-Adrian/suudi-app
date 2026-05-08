import { en } from './en';
import { ff } from './ff';
import { pc } from './pc';
import type { LanguageCode } from '@constants/languages';

const translations = { en, ff, pc };

export const useI18n = (lang: LanguageCode) => translations[lang] ?? en;
export type TFunction = typeof en;
