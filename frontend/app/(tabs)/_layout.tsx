import { Tabs } from 'expo-router';
import { View, Text, TouchableOpacity, Pressable } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useQuickExit } from '@hooks/useQuickExit';
import { useLanguage } from '@hooks/useLanguage';

function EmergencyBar() {
  const router = useRouter();
  return (
    <TouchableOpacity
      onPress={() => router.push('/(tabs)/support/emergency' as any)}
      className="bg-emergency h-9 items-center justify-center flex-row"
      activeOpacity={0.85}
    >
      <View className="w-2 h-2 rounded-full bg-white mr-2 opacity-90" />
      <Text className="text-white text-sm font-semibold">🆘  Emergency — Hold for Help</Text>
    </TouchableOpacity>
  );
}

function QuickExitButton() {
  const { exit } = useQuickExit();
  return (
    <TouchableOpacity
      onPress={exit}
      className="absolute top-12 right-4 bg-emergency rounded-2xl px-3 py-1 z-50"
      activeOpacity={0.8}
    >
      <Text className="text-white text-xs font-bold">✕ Exit</Text>
    </TouchableOpacity>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const { t }  = useLanguage();

  return (
    <View className="flex-1 bg-off-white">
      <QuickExitButton />
      <Tabs
        screenOptions={{ headerShown: false }}
        tabBar={({ state, navigation }) => (
          <View>
            <EmergencyBar />
            <View
              className="bg-purple-deep flex-row border-t border-white/10"
              style={{ paddingBottom: insets.bottom, height: 56 + insets.bottom }}
            >
              {['learn', 'uplift', 'support', 'settings'].map((name, i) => {
                const icons  = ['🎧', '💛', '🤝', '⚙'];
                const labels = [t.tabs.learn, t.tabs.uplift, t.tabs.support, t.tabs.settings];
                const isActive = state.index === i;
                return (
                  <TouchableOpacity
                    key={name}
                    onPress={() => navigation.navigate(name)}
                    className="flex-1 items-center justify-center pt-2"
                    activeOpacity={0.7}
                  >
                    {isActive && <View className="w-1 h-1 rounded-full bg-purple-mid mb-1" />}
                    <Text style={{ fontSize: isActive ? 26 : 22, opacity: isActive ? 1 : 0.38 }}>{icons[i]}</Text>
                    <Text
                      className="text-xs mt-0.5"
                      style={{ color: isActive ? '#EDE9FE' : 'rgba(255,255,255,0.38)', fontWeight: isActive ? '600' : '400', fontSize: 11 }}
                    >
                      {labels[i]}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}
      >
        <Tabs.Screen name="learn/index" />
        <Tabs.Screen name="uplift/index" />
        <Tabs.Screen name="support/index" />
        <Tabs.Screen name="settings/index" />
      </Tabs>
    </View>
  );
}
