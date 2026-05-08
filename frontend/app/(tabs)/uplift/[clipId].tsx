import { View, Text, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '@hooks/useLanguage';
import { useAudioPlayer } from '@hooks/useAudioPlayer';
import affirmations from '@config/affirmations.json';

export default function AffirmationPlayer() {
  const { clipId } = useLocalSearchParams<{ clipId: string }>();
  const router     = useRouter();
  const { t }      = useLanguage();
  const player     = useAudioPlayer();
  const clip       = affirmations.find(a => a.id === clipId);
  const idx        = affirmations.findIndex(a => a.id === clipId);
  if (!clip) return null;

  return (
    <SafeAreaView className="flex-1 bg-purple-soft" edges={['top', 'bottom']}>
      <View className="flex-row items-center px-5 pt-4">
        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-purple-primary text-2xl">←</Text>
        </TouchableOpacity>
        <Text className="text-purple-primary font-semibold text-base ml-4">Motivation</Text>
      </View>

      {/* Bloom decoration */}
      <View className="flex-1 items-center justify-center px-8">
        <View className="w-48 h-48 rounded-full bg-purple-mid/10 items-center justify-center mb-6">
          <View className="w-32 h-32 rounded-full bg-purple-mid/20 items-center justify-center">
            <Text className="text-7xl">{clip.emoji}</Text>
          </View>
        </View>
        <Text className="text-purple-primary text-3xl font-bold text-center mb-3" style={{ letterSpacing: -0.5 }}>{clip.title}</Text>
        <Text className="text-text-muted text-base italic text-center mb-10">{clip.subtitle}</Text>

        {/* Play button */}
        <TouchableOpacity
          onPress={player.toggle}
          className="w-20 h-20 rounded-full items-center justify-center shadow-lg mb-8"
          style={{ backgroundColor: '#6B21A8' }}
          activeOpacity={0.85}
        >
          <Text className="text-white text-3xl">{player.isPlaying ? '⏸' : '▶'}</Text>
        </TouchableOpacity>

        {/* Progress dots */}
        <View className="flex-row gap-2 mb-4">
          {affirmations.map((_, i) => (
            <View key={i} className="w-3 h-3 rounded-full" style={{ backgroundColor: i === idx ? '#6B21A8' : '#EDE9FE' }} />
          ))}
        </View>
        <Text className="text-text-muted text-sm">{idx + 1} of {affirmations.length}</Text>

        {/* Next */}
        {idx < affirmations.length - 1 && (
          <TouchableOpacity onPress={() => router.replace(`/(tabs)/uplift/${affirmations[idx+1].id}` as any)} className="mt-4">
            <Text className="text-teal text-base font-semibold">→ Next Affirmation</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}
