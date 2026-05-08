import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '@hooks/useLanguage';
import { LANGUAGES } from '@constants/languages';
import { secureSet } from '@utils/secureStorage';
import { STORAGE_KEYS } from '@utils/storageKeys';

const { width } = Dimensions.get('window');

type Step = 'language' | 'slide1' | 'slide2' | 'slide3';

export default function Onboarding() {
  const router          = useRouter();
  const { t, setLanguage, language } = useLanguage();
  const [step, setStep] = useState<Step>('language');

  const finish = async () => {
    await secureSet(STORAGE_KEYS.ONBOARDING_DONE, 'true');
    router.replace('/(tabs)/learn' as any);
  };

  if (step === 'language') {
    return (
      <SafeAreaView className="flex-1 bg-purple-deep px-5">
        <View className="flex-1 justify-center">
          <Text className="text-white text-3xl font-bold text-center mb-2">{t.chooseLanguage}</Text>
          <Text className="text-purple-soft text-base text-center mb-10">Suɓɓo Yeso · Select Language</Text>
          {LANGUAGES.map((lang) => (
            <TouchableOpacity key={lang.code}
              onPress={async () => { await setLanguage(lang.code); setStep('slide1'); }}
              className="rounded-2xl p-5 mb-3 flex-row items-center border border-white/20"
              style={{ backgroundColor: language === lang.code ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)' }}
              activeOpacity={0.8}>
              <Text className="text-2xl mr-4">🎙</Text>
              <View className="flex-1">
                <Text className="text-white font-bold text-lg">{lang.label}</Text>
                <Text className="text-purple-soft text-xs">{t.tapToPreview}</Text>
              </View>
              <Text className="text-purple-soft text-xl">›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </SafeAreaView>
    );
  }

  const slides = [
    { step: 'slide1' as Step, next: 'slide2' as Step, bg: 'bg-purple-deep', icon: '🛡', title: t.onboarding.s1.title, body: t.onboarding.s1.body, dot: 0 },
    { step: 'slide2' as Step, next: 'slide3' as Step, bg: 'bg-purple-mid',  icon: '🎧', title: t.onboarding.s2.title, body: t.onboarding.s2.body, dot: 1 },
    { step: 'slide3' as Step, next: null,             bg: 'bg-teal',        icon: '🤝', title: t.onboarding.s3.title, body: t.onboarding.s3.body, dot: 2 },
  ];
  const current = slides.find(s => s.step === step)!;

  return (
    <SafeAreaView className={`flex-1 ${current.bg} items-center justify-center px-8`}>
      <Text className="text-8xl mb-8">{current.icon}</Text>
      <Text className="text-white text-3xl font-bold text-center mb-4" style={{ letterSpacing: -0.5 }}>{current.title}</Text>
      <Text className="text-white/80 text-base text-center mb-12 leading-relaxed">{current.body}</Text>

      {/* Progress dots */}
      <View className="flex-row gap-2 mb-10">
        {[0,1,2].map(i => (
          <View key={i} className="w-3 h-3 rounded-full" style={{ backgroundColor: i === current.dot ? '#fff' : 'rgba(255,255,255,0.3)' }} />
        ))}
      </View>

      <TouchableOpacity
        onPress={() => current.next ? setStep(current.next) : finish()}
        className="w-full py-4 rounded-2xl items-center"
        style={{ backgroundColor: current.next ? 'rgba(255,255,255,0.2)' : '#fff' }}
        activeOpacity={0.85}
      >
        <Text style={{ color: current.next ? '#fff' : '#0D9488', fontWeight: '700', fontSize: 18 }}>
          {current.next ? t.onboarding.next : t.onboarding.getStarted}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
