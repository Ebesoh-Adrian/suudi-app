import { TouchableOpacity, Text, View } from 'react-native';

interface Props {
  onPress: () => void;
  isPlaying: boolean;
  label?: string;
}

export function QuizAudioButton({ onPress, isPlaying, label }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="items-center justify-center"
      activeOpacity={0.8}
    >
      <View className="w-24 h-24 rounded-full bg-purple-primary items-center justify-center mb-3" style={{ elevation: 4 }}>
        <Text style={{ fontSize: 42 }}>{isPlaying ? '⏸' : '🔊'}</Text>
      </View>
      {label && <Text className="text-text-muted text-sm text-center">{label}</Text>}
    </TouchableOpacity>
  );
}
