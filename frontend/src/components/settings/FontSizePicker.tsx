import { View, Text, TouchableOpacity } from 'react-native';
import type { FontSize } from '@types/settings.types';

interface Props { value: FontSize; onChange: (v: FontSize) => void; }

const SIZES: { key: FontSize; label: string }[] = [
  { key: 'small',  label: 'S' },
  { key: 'medium', label: 'M' },
  { key: 'large',  label: 'L' },
];

export function FontSizePicker({ value, onChange }: Props) {
  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      {SIZES.map(({ key, label }) => (
        <TouchableOpacity
          key={key}
          onPress={() => onChange(key)}
          style={{ paddingHorizontal: 14, paddingVertical: 6, borderRadius: 10, backgroundColor: value === key ? '#6B21A8' : '#F3F4F6' }}
        >
          <Text style={{ color: value === key ? '#fff' : '#6B7280', fontSize: 13, fontWeight: '600' }}>{label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
