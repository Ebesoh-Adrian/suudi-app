import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { useLanguageStore } from '@store/languageStore';
import { useProgressStore } from '@store/progressStore';
import { useSettingsStore } from '@store/settingsStore';
import { useEmergencyStore } from '@store/emergencyStore';
import { enableFlagSecure } from '@utils/flagSecure';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const hydrateLanguage  = useLanguageStore(s => s.hydrateLanguage);
  const hydrateProgress  = useProgressStore(s => s.hydrateProgress);
  const hydrateSettings  = useSettingsStore(s => s.hydrateSettings);
  const hydrateEmergency = useEmergencyStore(s => s.hydrateEmergency);

  useEffect(() => {
    enableFlagSecure();
    Promise.all([
      hydrateLanguage(),
      hydrateProgress(),
      hydrateSettings(),
      hydrateEmergency(),
    ]).then(() => SplashScreen.hideAsync());
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="decoy" />
          <Stack.Screen name="onboarding/index" />
          <Stack.Screen name="(tabs)" />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
