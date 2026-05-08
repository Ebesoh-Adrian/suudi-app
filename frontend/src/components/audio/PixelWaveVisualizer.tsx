import { View } from 'react-native';
import Animated, { useAnimatedStyle, withRepeat, withTiming, useSharedValue, withSequence } from 'react-native-reanimated';
import { useEffect } from 'react';

const BARS = [3, 5, 8, 6, 4, 7, 9, 5, 3, 6, 8, 7, 4, 5, 7];

interface Props {
  isPlaying: boolean;
  color?: string;
  barWidth?: number;
}

export function PixelWaveVisualizer({ isPlaying, color = '#EDE9FE', barWidth = 10 }: Props) {
  return (
    <View className="flex-row items-end gap-1 h-20">
      {BARS.map((h, i) => (
        <View
          key={i}
          style={{
            width: barWidth,
            height: h * 7,
            backgroundColor: isPlaying ? color : `${color}55`,
            borderRadius: 3,
          }}
        />
      ))}
    </View>
  );
}
