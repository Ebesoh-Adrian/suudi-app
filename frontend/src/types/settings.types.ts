export type FontSize     = 'small' | 'medium' | 'large';
export interface AppSettings {
  language:      import('./language.types').LanguageCode;
  fontSize:      FontSize;
  highContrast:  boolean;
  autoPlayAudio: boolean;
}
