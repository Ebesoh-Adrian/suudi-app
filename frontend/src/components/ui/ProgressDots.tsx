import { View, TouchableOpacity } from 'react-native';

interface Props {
  total: number;
  current: number;
  activeColor?: string;
  inactiveColor?: string;
  onPress?: (i: number) => void;
}

export function ProgressDots({ total, current, activeColor = '#6B21A8', inactiveColor = '#E5E7EB', onPress }: Props) {
  return (
    <View className="flex-row gap-2 justify-center">
      {Array.from({ length: total }).map((_, i) => (
        <TouchableOpacity key={i} onPress={() => onPress?.(i)} disabled={!onPress}>
          <View style={{ width: i === current ? 24 : 10, height: 10, borderRadius: 5, backgroundColor: i === current ? activeColor : inactiveColor }} />
        </TouchableOpacity>
      ))}
    </View>
  );
}
