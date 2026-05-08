import type { LanguageCode } from '@constants/languages';

// Module audio: story + key message per language
export const getModuleAudio = (moduleId: string, lang: LanguageCode) => ({
  story:   require(`../../assets/audio/${lang}/modules/${moduleId}_story.mp3`),
  message: require(`../../assets/audio/${lang}/modules/${moduleId}_message.mp3`),
});

// Quiz audio
export const getQuizAudio = (questionId: string, lang: LanguageCode) =>
  require(`../../assets/audio/${lang}/quiz/${questionId}.mp3`);

// Affirmation clip audio
export const getAffirmationAudio = (clipId: string, lang: LanguageCode) =>
  require(`../../assets/audio/${lang}/affirmations/${clipId}.mp3`);

// UI audio (button labels, welcome greeting)
export const getUIAudio = (fileName: string, lang: LanguageCode) =>
  require(`../../assets/audio/${lang}/ui/${fileName}.mp3`);

// Quiz feedback
export const getQuizFeedback = (correct: boolean, lang: LanguageCode) =>
  require(`../../assets/audio/${lang}/quiz/${correct ? 'feedback_correct' : 'feedback_wrong'}.mp3`);
