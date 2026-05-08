export type QuizAnswer = 'yes' | 'no';

export interface QuizQuestion {
  id:             string;
  moduleId:       string;
  questionAudio:  string;
  correctAnswer:  QuizAnswer;
  feedbackCorrect: string;
  feedbackWrong:   string;
}
