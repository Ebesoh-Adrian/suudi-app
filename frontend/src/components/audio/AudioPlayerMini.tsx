import { TouchableOpacity, Text, View } from 'react-native';

interface Props {
  isPlaying: boolean;
  onToggle: () => void;
  label?: string;
  color?: string;
}

export function AudioPlayerMini({ isPlaying, onToggle, label, color = '#6B21A8' }: Props) {
  return (
    <TouchableOpacity onPress={onToggle} className="flex-row items-center gap-3" activeOpacity={0.8}>
      <View className="w-10 h-10 rounded-full items-center justify-center" style={{ backgroundColor: color }}>
        <Text className="text-white text-base">{isPlaying ? '⏸' : '▶'}</Text>
      </View>
      {label && <Text className="text-text-dark text-sm font-semibold">{label}</Text>}
    </TouchableOpacity>
  );
}
