import { View } from 'react-native';
import { ProgressDots } from '@components/ui/ProgressDots';

interface Props { total: number; current: number; }

export function QuizProgressDots({ total, current }: Props) {
  return <ProgressDots total={total} current={current} activeColor="#6B21A8" />;
}
