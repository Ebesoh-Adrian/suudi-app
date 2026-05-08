import { View } from 'react-native';

interface Props {
  progress: number; // 0-1
  color?: string;
  bg?: string;
  height?: number;
  rounded?: boolean;
}

export function ProgressBar({ progress, color = '#6B21A8', bg = '#E5E7EB', height = 6, rounded = true }: Props) {
  return (
    <View style={{ height, backgroundColor: bg, borderRadius: rounded ? height : 0, overflow: 'hidden' }}>
      <View style={{ height, width: `${Math.min(progress, 1) * 100}%`, backgroundColor: color, borderRadius: rounded ? height : 0 }} />
    </View>
  );
}
