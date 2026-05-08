import { View, Text } from 'react-native';

interface Props { label: string; color?: string; textColor?: string; }

export function PillBadge({ label, color = '#EDE9FE', textColor = '#6B21A8' }: Props) {
  return (
    <View style={{ backgroundColor: color, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 3, alignSelf: 'flex-start' }}>
      <Text style={{ color: textColor, fontSize: 11, fontWeight: '600' }}>{label}</Text>
    </View>
  );
}
