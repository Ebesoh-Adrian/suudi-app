import { Text, View } from 'react-native';

interface Props { label: string; }

export function SectionLabel({ label }: Props) {
  return (
    <View style={{ marginBottom: 8, marginTop: 4 }}>
      <Text style={{ color: '#6B7280', fontSize: 11, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1.2 }}>{label}</Text>
    </View>
  );
}
