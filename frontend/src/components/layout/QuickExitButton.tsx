import { TouchableOpacity, Text } from 'react-native';
import { useQuickExit } from '@hooks/useQuickExit';

export function QuickExitButton() {
  const { exit } = useQuickExit();
  return (
    <TouchableOpacity
      onPress={exit}
      className="absolute top-12 right-4 bg-emergency rounded-2xl px-3 py-1.5 z-50"
      activeOpacity={0.8}
    >
      <Text className="text-white text-xs font-bold">✕ Exit</Text>
    </TouchableOpacity>
  );
}
