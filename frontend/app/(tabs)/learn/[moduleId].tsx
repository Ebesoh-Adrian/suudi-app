import { View, Text, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import { useLanguage } from '@hooks/useLanguage';
import { useProgress } from '@hooks/useProgress';
import { useAudioPlayer } from '@hooks/useAudioPlayer';
import modules from '@config/modules.json';

export default function ModulePlayer() {
  const { moduleId } = useLocalSearchParams<{ moduleId: string }>();
  const router       = useRouter();
  const { language, t } = useLanguage();
  const { completeModule } = useProgress();
  const player       = useAudioPlayer();
  const [phase, setPhase] = useState<'story' | 'message' | 'quiz'>('story');

  const mod = modules.find(m => m.id === moduleId);
  if (!mod) return null;

  const progress = player.duration ? player.position / player.duration : 0;
  const fmt = (ms: number) => {
    const s = Math.floor(ms / 1000);
    return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
  };

  return (
    <SafeAreaView className="flex-1 bg-purple-deep" edges={['top']}>
      {/* Header */}
      <View className="flex-row items-center px-5 pt-4 pb-2">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Text className="text-white text-2xl">←</Text>
        </TouchableOpacity>
        <Text className="text-white text-base font-semibold flex-1" numberOfLines={1}>{mod.title}</Text>
        <Text className="text-purple-soft text-xs">Module {mod.order} of 6</Text>
      </View>

      {/* Pixel Wave Visualizer placeholder */}
      <View className="items-center justify-center flex-1 max-h-48">
        <View className="flex-row items-end gap-1">
          {[3,5,8,6,4,7,8,5,3,6,8,7,4,5,7,6].map((h, i) => (
            <View key={i} className="w-3 rounded-sm" style={{ height: h * 8, backgroundColor: player.isPlaying ? '#EDE9FE' : 'rgba(237,233,254,0.4)' }} />
          ))}
        </View>
      </View>

      {/* Glass card controls */}
      <View className="bg-white/10 rounded-t-3xl p-6 border border-white/20">
        <Text className="text-purple-soft text-xs text-center mb-1">🎙 Community Voice Narrator</Text>
        {/* Progress bar */}
        <View className="h-1 bg-white/20 rounded-full mt-3 mb-1">
          <View className="h-1 bg-white rounded-full" style={{ width: `${progress * 100}%` }} />
        </View>
        <View className="flex-row justify-between mb-4">
          <Text className="text-purple-soft text-xs">{fmt(player.position)}</Text>
          <Text className="text-purple-soft text-xs">{fmt(player.duration)}</Text>
        </View>
        {/* Controls */}
        <View className="flex-row items-center justify-center gap-8 mb-6">
          <TouchableOpacity><Text className="text-white text-3xl">⏮</Text></TouchableOpacity>
          <TouchableOpacity
            onPress={player.toggle}
            className="w-18 h-18 rounded-full bg-white items-center justify-center shadow-lg"
            style={{ width: 72, height: 72 }}
          >
            <Text className="text-purple-primary text-3xl">{player.isPlaying ? '⏸' : '▶'}</Text>
          </TouchableOpacity>
          <TouchableOpacity><Text className="text-white text-3xl">⏭</Text></TouchableOpacity>
        </View>
        {/* Key message */}
        <View className="bg-white/10 rounded-2xl p-4">
          <Text className="text-purple-soft text-xs uppercase tracking-wider mb-1">Key Message</Text>
          <Text className="text-white text-sm">No one has the right to hurt you. Violence destroys families.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
