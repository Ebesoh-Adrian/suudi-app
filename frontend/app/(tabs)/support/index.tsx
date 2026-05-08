import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '@hooks/useLanguage';

const ACTIONS = [
  { icon: '🚔', titleKey: 'police',   subtitleKey: 'policeSub',   badge: 'Call',   badgeColor: '#DC2626', accent: '#DC2626' },
  { icon: '🏢', titleKey: 'ngo',      subtitleKey: 'ngoSub',      badge: 'View',   badgeColor: '#0D9488', accent: '#0D9488' },
  { icon: '👤', titleKey: 'trusted',  subtitleKey: 'trustedSub',  badge: 'View',   badgeColor: '#6B21A8', accent: '#6B21A8' },
  { icon: '📩', titleKey: 'sms',      subtitleKey: 'smsSub',      badge: 'Send',   badgeColor: '#DC2626', accent: '#DC2626' },
];

const LABELS: Record<string, string> = {
  police:     'Police & Hotlines',    policeSub:  'Quick call to emergency numbers',
  ngo:        'NGO Partners',         ngoSub:     'Local organisations near you',
  trusted:    'Trusted Contacts',     trustedSub: 'People who can help you',
  sms:        'Send SMS Alert',       smsSub:     'Send a quiet message for help',
};

export default function SupportScreen() {
  const router = useRouter();
  const { t }  = useLanguage();

  return (
    <SafeAreaView className="flex-1 bg-off-white" edges={['top']}>
      {/* Header */}
      <View className="bg-teal px-5 pt-4 pb-6 rounded-b-3xl">
        <Text className="text-white text-2xl font-bold">{t.support.title}</Text>
        <Text className="text-white/80 text-sm mt-1 italic">{t.support.subtitle}</Text>
      </View>

      <ScrollView className="flex-1 px-5 pt-4" showsVerticalScrollIndicator={false}>
        {ACTIONS.map((action) => (
          <TouchableOpacity
            key={action.titleKey}
            onPress={() => router.push('/(tabs)/support/emergency' as any)}
            className="bg-white rounded-2xl mb-3 flex-row items-center px-4 py-4 shadow-sm overflow-hidden"
            activeOpacity={0.8}
          >
            <View className="w-1 absolute left-0 top-0 bottom-0" style={{ backgroundColor: action.accent }} />
            <Text className="text-2xl mr-3 ml-2">{action.icon}</Text>
            <View className="flex-1">
              <Text className="text-text-dark font-bold text-base">{LABELS[action.titleKey]}</Text>
              <Text className="text-text-muted text-xs mt-0.5">{LABELS[action.subtitleKey]}</Text>
            </View>
            <View className="px-3 py-1 rounded-lg" style={{ backgroundColor: action.badgeColor }}>
              <Text className="text-white text-xs font-bold">{action.badge}</Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Emergency Hub CTA */}
        <TouchableOpacity
          onPress={() => router.push('/(tabs)/support/emergency' as any)}
          className="border-2 rounded-2xl p-4 flex-row items-center justify-between mt-2"
          style={{ borderColor: '#0D9488' }}
          activeOpacity={0.8}
        >
          <View>
            <Text className="text-teal font-bold text-lg">{t.support.emergencyHub}</Text>
            <Text className="text-text-muted text-sm mt-0.5">{t.support.emergencyHubSub}</Text>
          </View>
          <View className="w-12 h-12 rounded-full bg-emergency items-center justify-center">
            <Text className="text-white text-xl">→</Text>
          </View>
        </TouchableOpacity>
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
}
