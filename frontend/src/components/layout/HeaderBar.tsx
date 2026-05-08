import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

interface Props {
  title: string;
  subtitle?: string;
  bg?: string;
  showBack?: boolean;
  type?: 'A' | 'B'; // A = 200px gradient, B = 100px solid
}

export function HeaderBar({ title, subtitle, bg = '#3B0764', showBack = false, type = 'B' }: Props) {
  const router = useRouter();
  const height = type === 'A' ? 200 : 100;
  return (
    <View style={{ backgroundColor: bg, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24, minHeight: height, justifyContent: 'flex-end' }}>
      {showBack && (
        <TouchableOpacity onPress={() => router.back()} style={{ position: 'absolute', top: 16, left: 16 }}>
          <Text style={{ color: '#fff', fontSize: 24 }}>←</Text>
        </TouchableOpacity>
      )}
      <Text style={{ color: '#fff', fontSize: 26, fontWeight: '700', letterSpacing: -0.5 }}>{title}</Text>
      {subtitle && <Text style={{ color: '#EDE9FE', fontSize: 13, marginTop: 4 }}>{subtitle}</Text>}
    </View>
  );
}
