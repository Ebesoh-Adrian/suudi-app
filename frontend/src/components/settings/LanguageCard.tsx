import { TouchableOpacity, Text, View } from 'react-native';
import type { LanguageCode } from '@constants/languages';

interface Props {
  code: LanguageCode;
  label: string;
  isActive: boolean;
  onPress: () => void;
  onPreview?: () => void;
  dark?: boolean;
}

export function LanguageCard({ code, label, isActive, onPress, onPreview, dark = false }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: dark ? (isActive ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)') : (isActive ? '#EDE9FE' : '#fff'),
        borderRadius: 16, padding: 20, marginBottom: 12, flexDirection: 'row', alignItems: 'center',
        borderWidth: isActive ? 2 : 1, borderColor: isActive ? '#7C3AED' : (dark ? 'rgba(255,255,255,0.18)' : '#E5E7EB'),
      }}
      activeOpacity={0.8}
    >
      <Text style={{ fontSize: 22, marginRight: 14 }}>🎙</Text>
      <Text style={{ flex: 1, color: dark ? '#fff' : '#1E1B2E', fontWeight: '700', fontSize: 17 }}>{label}</Text>
      {isActive && <Text style={{ color: '#16A34A', fontSize: 22, fontWeight: '700' }}>✓</Text>}
    </TouchableOpacity>
  );
}
