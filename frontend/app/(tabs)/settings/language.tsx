import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '@hooks/useLanguage';
import { LANGUAGES } from '@constants/languages';

export default function LanguageSettings() {
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();

  return (
    <SafeAreaView className="flex-1 bg-purple-deep" edges={['top']}>
      <View className="flex-row items-center px-5 pt-4 pb-6">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Text className="text-white text-2xl">←</Text>
        </TouchableOpacity>
        <Text className="text-white text-xl font-bold">App Language</Text>
      </View>

      <View className="flex-1 px-5">
        {LANGUAGES.map((lang) => {
          const isActive = language === lang.code;
          return (
            <TouchableOpacity
              key={lang.code}
              onPress={() => setLanguage(lang.code)}
              className="rounded-2xl p-5 mb-3 flex-row items-center border"
              style={{
                backgroundColor: isActive ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)',
                borderColor: isActive ? '#7C3AED' : 'rgba(255,255,255,0.18)',
                borderLeftWidth: isActive ? 3 : 1,
              }}
              activeOpacity={0.8}
            >
              <Text className="text-2xl mr-4">🎙</Text>
              <View className="flex-1">
                <Text className="text-white font-bold text-lg">{lang.label}</Text>
                <Text className="text-purple-soft text-xs mt-0.5">{t.tapToPreview}</Text>
              </View>
              {isActive && <Text className="text-green-400 text-xl font-bold">✓</Text>}
            </TouchableOpacity>
          );
        })}

        <View className="bg-white/10 rounded-2xl p-4 mt-4 border border-white/20 flex-row items-center">
          <Text className="text-xl mr-3">🔊</Text>
          <Text className="text-purple-soft text-sm flex-1">Language updates all content immediately</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
