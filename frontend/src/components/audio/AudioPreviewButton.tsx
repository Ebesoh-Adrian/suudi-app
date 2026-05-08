import { TouchableOpacity, Text } from 'react-native';

interface Props {
  label: string;
  isPlaying: boolean;
  onPress: () => void;
  color?: string;
}

export function AudioPreviewButton({ label, isPlaying, onPress, color = '#0D9488' }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row items-center gap-2 px-4 py-2 rounded-xl border"
      style={{ borderColor: color }}
      activeOpacity={0.8}
    >
      <Text style={{ color, fontSize: 16 }}>{isPlaying ? '⏸' : '🔊'}</Text>
      <Text style={{ color, fontSize: 13, fontWeight: '600' }}>{label}</Text>
    </TouchableOpacity>
  );
}
