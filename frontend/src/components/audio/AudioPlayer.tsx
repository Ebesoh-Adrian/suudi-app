import { View, Text, TouchableOpacity } from 'react-native';
import { useAudioPlayer } from '@hooks/useAudioPlayer';

interface Props {
  source: any;
  autoPlay?: boolean;
  label?: string;
  accentColor?: string;
}

export function AudioPlayer({ source, label, accentColor = '#6B21A8' }: Props) {
  const { toggle, isPlaying, position, duration, isLoaded } = useAudioPlayer();

  const progress = duration ? position / duration : 0;
  const fmt = (ms: number) => {
    const s = Math.floor(ms / 1000);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };

  return (
    <View className="bg-white rounded-2xl p-4 shadow-sm">
      {label && <Text className="text-text-muted text-xs mb-3">{label}</Text>}
      <View className="h-1.5 bg-gray-100 rounded-full mb-2">
        <View className="h-1.5 rounded-full" style={{ width: `${progress * 100}%`, backgroundColor: accentColor }} />
      </View>
      <View className="flex-row items-center justify-between">
        <Text className="text-text-muted text-xs">{fmt(position)}</Text>
        <TouchableOpacity
          onPress={toggle}
          className="w-12 h-12 rounded-full items-center justify-center"
          style={{ backgroundColor: accentColor }}
          activeOpacity={0.85}
        >
          <Text className="text-white text-xl">{isPlaying ? '⏸' : '▶'}</Text>
        </TouchableOpacity>
        <Text className="text-text-muted text-xs">{fmt(duration)}</Text>
      </View>
    </View>
  );
}
