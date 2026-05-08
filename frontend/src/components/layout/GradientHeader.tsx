import { View, Text } from 'react-native';
// Note: install expo-linear-gradient for real gradients
// For now uses flat color fallback

interface Props {
  title: string;
  subtitle?: string;
  emoji?: string;
  color?: string;
}

export function GradientHeader({ title, subtitle, emoji, color = '#3B0764' }: Props) {
  return (
    <View style={{ backgroundColor: color, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 28, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 }}>
      {emoji && <Text style={{ fontSize: 32, marginBottom: 8 }}>{emoji}</Text>}
      <Text style={{ color: '#fff', fontSize: 26, fontWeight: '700', letterSpacing: -0.5 }}>{title}</Text>
      {subtitle && <Text style={{ color: 'rgba(237,233,254,0.85)', fontSize: 13, marginTop: 4 }}>{subtitle}</Text>}
    </View>
  );
}
