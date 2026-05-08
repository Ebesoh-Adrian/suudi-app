import { View, Text, TouchableOpacity } from 'react-native';
import { makeCall } from '@utils/callHelper';

interface Props {
  name: string;
  subtitle?: string;
  phone: string;
  icon?: string;
  accentColor?: string;
  onSMS?: () => void;
  dark?: boolean;
}

export function ContactCard({ name, subtitle, phone, icon = '👤', accentColor = '#6B21A8', onSMS, dark = false }: Props) {
  const bg    = dark ? 'rgba(255,255,255,0.08)' : '#fff';
  const text1 = dark ? '#fff'        : '#1E1B2E';
  const text2 = dark ? '#EDE9FE'     : '#6B7280';

  return (
    <View className="rounded-2xl p-4 mb-3 flex-row items-center border" style={{ backgroundColor: bg, borderColor: dark ? 'rgba(255,255,255,0.18)' : '#E5E7EB' }}>
      <View className="w-1 absolute left-0 top-0 bottom-0 rounded-l-2xl" style={{ backgroundColor: accentColor }} />
      <Text className="text-2xl ml-3 mr-3">{icon}</Text>
      <View className="flex-1">
        <Text style={{ color: text1, fontWeight: '700', fontSize: 16 }}>{name}</Text>
        {subtitle && <Text style={{ color: text2, fontSize: 12 }}>{subtitle}</Text>}
      </View>
      <View className="gap-1">
        <TouchableOpacity onPress={() => makeCall(phone)} className="px-3 py-1.5 rounded-lg" style={{ backgroundColor: accentColor }}>
          <Text className="text-white text-xs font-bold">Call</Text>
        </TouchableOpacity>
        {onSMS && (
          <TouchableOpacity onPress={onSMS} className="px-3 py-1.5 rounded-lg bg-purple-primary">
            <Text className="text-white text-xs font-bold">SMS</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
