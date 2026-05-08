import { TouchableOpacity, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

export function EmergencyBar() {
  const router = useRouter();
  return (
    <TouchableOpacity
      onPress={() => router.push('/(tabs)/support/emergency' as any)}
      className="bg-emergency h-9 flex-row items-center justify-center"
      activeOpacity={0.85}
    >
      <View className="w-2 h-2 rounded-full bg-white mr-2 opacity-90" />
      <Text className="text-white text-sm font-semibold">🆘  Emergency — Hold for Help</Text>
    </TouchableOpacity>
  );
}
