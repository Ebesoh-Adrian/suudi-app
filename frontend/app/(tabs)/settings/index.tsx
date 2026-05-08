import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '@hooks/useLanguage';
import { useSettings } from '@hooks/useSettings';

function SettingsRow({ icon, label, right }: { icon: string; label: string; right: React.ReactNode }) {
  return (
    <View className="flex-row items-center px-4 py-4 min-h-16">
      <Text className="text-xl mr-3">{icon}</Text>
      <Text className="flex-1 text-text-dark font-semibold text-base">{label}</Text>
      {right}
    </View>
  );
}

function Divider() {
  return <View className="h-px bg-gray-100 mx-4" />;
}

export default function SettingsScreen() {
  const router    = useRouter();
  const { t, language } = useLanguage();
  const { fontSize, highContrast, autoPlayAudio, setFontSize, setHighContrast, setAutoPlayAudio } = useSettings();

  const langLabels: Record<string, string> = { en: 'English', ff: 'Fulfulde', pc: 'Pidgin' };

  return (
    <SafeAreaView className="flex-1 bg-off-white" edges={['top']}>
      <View className="bg-purple-deep px-5 pt-4 pb-6 rounded-b-3xl">
        <Text className="text-white text-2xl font-bold">{t.settings.title}</Text>
        <Text className="text-purple-soft text-sm mt-1">{t.settings.subtitle}</Text>
      </View>

      <ScrollView className="flex-1 px-5 pt-4" showsVerticalScrollIndicator={false}>
        <Text className="text-text-muted text-xs uppercase tracking-widest mb-2 font-semibold">GENERAL</Text>
        <View className="bg-white rounded-2xl mb-4 shadow-sm overflow-hidden">
          <TouchableOpacity onPress={() => router.push('/(tabs)/settings/language' as any)}>
            <SettingsRow icon="🌐" label={t.settings.language}
              right={<View className="flex-row items-center gap-2">
                <Text className="text-teal font-semibold">{langLabels[language]}</Text>
                <Text className="text-text-muted">›</Text>
              </View>}
            />
          </TouchableOpacity>
        </View>

        <Text className="text-text-muted text-xs uppercase tracking-widest mb-2 font-semibold">CONTACTS</Text>
        <View className="bg-white rounded-2xl mb-4 shadow-sm overflow-hidden">
          <TouchableOpacity onPress={() => router.push('/(tabs)/settings/contacts' as any)}>
            <SettingsRow icon="👤" label={t.settings.contacts}
              right={<Text className="text-text-muted">›</Text>} />
          </TouchableOpacity>
          <Divider />
          <TouchableOpacity onPress={() => router.push('/(tabs)/settings/contacts' as any)}>
            <SettingsRow icon="➕" label={t.settings.addContact}
              right={<Text className="text-teal">›</Text>} />
          </TouchableOpacity>
        </View>

        <Text className="text-text-muted text-xs uppercase tracking-widest mb-2 font-semibold">ACCESSIBILITY</Text>
        <View className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <SettingsRow icon="🔤" label={t.settings.textSize}
            right={
              <View className="flex-row gap-1">
                {(['small','medium','large'] as const).map(s => (
                  <TouchableOpacity key={s} onPress={() => setFontSize(s)}
                    className="px-3 py-1 rounded-lg"
                    style={{ backgroundColor: fontSize === s ? '#6B21A8' : '#F3F4F6' }}>
                    <Text style={{ color: fontSize === s ? '#fff' : '#6B7280', fontSize: 11 }}>
                      {s === 'small' ? 'S' : s === 'medium' ? 'M' : 'L'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            }
          />
          <Divider />
          <SettingsRow icon="🌗" label={t.settings.highContrast}
            right={<Switch value={highContrast} onValueChange={setHighContrast} trackColor={{ true: '#6B21A8' }} />}
          />
          <Divider />
          <SettingsRow icon="🔊" label={t.settings.autoPlay}
            right={<Switch value={autoPlayAudio} onValueChange={setAutoPlayAudio} trackColor={{ true: '#6B21A8' }} />}
          />
        </View>
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
}
