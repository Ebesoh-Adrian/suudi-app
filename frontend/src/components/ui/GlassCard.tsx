import { View, ViewStyle } from 'react-native';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
  dark?: boolean;
}

export function GlassCard({ children, style, dark = false }: Props) {
  return (
    <View style={[{
      backgroundColor: dark ? 'rgba(255,255,255,0.08)' : '#fff',
      borderRadius: 20,
      padding: 16,
      borderWidth: 1,
      borderColor: dark ? 'rgba(255,255,255,0.18)' : '#E5E7EB',
      shadowColor: '#000',
      shadowOpacity: 0.04,
      shadowRadius: 8,
      elevation: 2,
    }, style]}>
      {children}
    </View>
  );
}
