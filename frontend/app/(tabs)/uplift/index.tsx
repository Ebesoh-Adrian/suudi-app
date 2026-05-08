import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '@hooks/useLanguage';
import affirmations from '@config/affirmations.json';

export default function UpliftScreen() {
  const router = useRouter();
  const { t }  = useLanguage();

  return (
    <SafeAreaView className="flex-1 bg-amber-light" edges={['top']}>
      {/* Header */}
      <View className="bg-amber px-5 pt-4 pb-6 rounded-b-3xl">
        <Text className="text-white text-2xl font-bold">{t.uplift.title}</Text>
        <Text className="text-white/80 text-sm mt-1 italic">{t.uplift.subtitle}</Text>
      </View>

      <ScrollView className="flex-1 px-5 pt-4" showsVerticalScrollIndicator={false}>
        <Text className="text-text-muted text-sm mb-4">{t.uplift.choose}</Text>
        <View className="flex-row flex-wrap justify-between">
          {affirmations.map((clip) => (
            <TouchableOpacity
              key={clip.id}
              onPress={() => router.push(`/(tabs)/uplift/${clip.id}` as any)}
              className="bg-white rounded-2xl mb-3 p-4 items-center shadow-sm"
              style={{ width: '48%' }}
              activeOpacity={0.8}
            >
              <Text className="text-4xl mb-2">{clip.emoji}</Text>
              <Text className="text-text-dark font-bold text-sm text-center">{clip.title}</Text>
              <TouchableOpacity className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-teal items-center justify-center">
                <Text className="text-white text-xs">▶</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
}
