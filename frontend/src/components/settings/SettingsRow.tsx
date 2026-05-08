import { View, Text, TouchableOpacity } from 'react-native';

interface Props {
  icon: string;
  label: string;
  right?: React.ReactNode;
  onPress?: () => void;
}

export function SettingsRow({ icon, label, right, onPress }: Props) {
  const Inner = (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16, minHeight: 60 }}>
      <Text style={{ fontSize: 20, marginRight: 12 }}>{icon}</Text>
      <Text style={{ flex: 1, color: '#1E1B2E', fontWeight: '600', fontSize: 16 }}>{label}</Text>
      {right}
    </View>
  );
  if (onPress) return <TouchableOpacity onPress={onPress} activeOpacity={0.7}>{Inner}</TouchableOpacity>;
  return Inner;
}
