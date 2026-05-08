import { View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { QuickExitButton } from './QuickExitButton';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
  bg?: string;
  showExit?: boolean;
}

export function ScreenWrapper({ children, bg = '#FAF9FF', showExit = true }: Props) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={['top']}>
      {showExit && <QuickExitButton />}
      <View style={{ flex: 1 }}>{children}</View>
    </SafeAreaView>
  );
}
