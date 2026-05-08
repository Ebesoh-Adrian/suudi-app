import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBackHandlerTrap } from '@utils/backHandlerTrap';

// DECOY SCREEN — Must look completely unrelated to Suudi
// Back button is trapped — cannot return to app
const TIPS = [
  { title: 'Best time to plant sorghum', body: 'Planting in early June gives the best yield in the Far North. Soil moisture levels are optimal after the first rains...' },
  { title: 'Caring for cattle in dry season', body: 'Ensure water access at least twice daily when temperatures exceed 35°C. Move herds toward northern grazing areas...' },
  { title: 'Water management for pastoralists', body: 'Small earthworks near grazing land retain moisture through dry months and improve soil quality for next season...' },
];

export default function DecoyScreen() {
  useBackHandlerTrap(); // Traps Android back button — loops back here

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Plain green header — no purple, no Suudi branding */}
      <View className="bg-green-700 px-4 py-3 flex-row items-center">
        <Text className="text-2xl mr-2">🌾</Text>
        <Text className="text-white text-lg font-bold">Farming Tips — North Cameroon</Text>
      </View>
      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        {TIPS.map((tip, i) => (
          <View key={i} className="bg-white rounded-lg p-4 mb-3 border-l-4 border-green-700 shadow-sm">
            <Text className="text-base font-bold text-gray-800 mb-1">{tip.title}</Text>
            <Text className="text-sm text-gray-500 leading-relaxed">{tip.body}</Text>
          </View>
        ))}
      </ScrollView>
      <View className="bg-gray-100 py-3">
        <Text className="text-center text-xs text-gray-400">© Agri-Tips Cameroon 2024</Text>
      </View>
    </SafeAreaView>
  );
}
