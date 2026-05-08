import { View, Text } from 'react-native';

interface Props {
  icon?: string;
  text: string;
  color?: string;
  bg?: string;
}

export function InfoBox({ icon = 'ℹ', text, color = '#6B21A8', bg = '#EDE9FE' }: Props) {
  return (
    <View style={{ backgroundColor: bg, borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'flex-start' }}>
      <Text style={{ fontSize: 18, marginRight: 10 }}>{icon}</Text>
      <Text style={{ flex: 1, color, fontSize: 13, lineHeight: 20 }}>{text}</Text>
    </View>
  );
}
