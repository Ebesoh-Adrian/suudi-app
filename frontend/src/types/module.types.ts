export type ModuleStatus = 'locked' | 'active' | 'completed';

export interface Module {
  id: string;
  order: number;
  title: string;
  topic: string;
  duration: string;
  storyAudio:   string; // relative path in assets/audio/
  messageAudio: string;
  quizIds: string[];
  status?: ModuleStatus;
}
