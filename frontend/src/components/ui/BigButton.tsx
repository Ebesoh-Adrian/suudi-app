import { TouchableOpacity, Text, ViewStyle } from 'react-native';

interface Props {
  label: string;
  onPress: () => void;
  color?: string;
  textColor?: string;
  style?: ViewStyle;
  disabled?: boolean;
  icon?: string;
}

export function BigButton({ label, onPress, color = '#6B21A8', textColor = '#fff', style, disabled, icon }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[{ backgroundColor: color, borderRadius: 16, paddingVertical: 16, paddingHorizontal: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', opacity: disabled ? 0.5 : 1 }, style]}
      activeOpacity={0.85}
    >
      {icon && <Text style={{ fontSize: 20, marginRight: 8 }}>{icon}</Text>}
      <Text style={{ color: textColor, fontWeight: '700', fontSize: 18 }}>{label}</Text>
    </TouchableOpacity>
  );
}
