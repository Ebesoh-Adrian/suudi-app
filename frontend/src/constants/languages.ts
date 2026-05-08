export type LanguageCode = 'en' | 'ff' | 'pc';

export const LANGUAGES = [
  { code: 'ff' as LanguageCode, label: 'Fulfulde (Mbororo)', preview: 'ff/ui/lang_preview.mp3' },
  { code: 'pc' as LanguageCode, label: 'Pidgin English',     preview: 'pc/ui/lang_preview.mp3' },
  { code: 'en' as LanguageCode, label: 'English',            preview: 'en/ui/lang_preview.mp3' },
] as const;
