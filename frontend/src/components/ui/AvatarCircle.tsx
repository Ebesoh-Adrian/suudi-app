import { View, Text } from 'react-native';

interface Props { name: string; size?: number; color?: string; }

export function AvatarCircle({ name, size = 44, color = '#6B21A8' }: Props) {
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#fff', fontWeight: '700', fontSize: size * 0.35 }}>{initials}</Text>
    </View>
  );
}
