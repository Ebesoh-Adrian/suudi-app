import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { useLanguageStore } from '@store/languageStore';
import { secureGet } from '@utils/secureStorage';
import { STORAGE_KEYS } from '@utils/storageKeys';

export default function Index() {
  const router      = useRouter();
  const isHydrated  = useLanguageStore(s => s.isHydrated);

  useEffect(() => {
    if (!isHydrated) return;
    (async () => {
      const onboardingDone = await secureGet(STORAGE_KEYS.ONBOARDING_DONE);
      if (!onboardingDone) router.replace('/onboarding' as any);
      else                 router.replace('/(tabs)/learn' as any);
    })();
  }, [isHydrated]);

  return (
    <View className="flex-1 items-center justify-center bg-purple-deep">
      <ActivityIndicator color="#EDE9FE" size="large" />
    </View>
  );
}
