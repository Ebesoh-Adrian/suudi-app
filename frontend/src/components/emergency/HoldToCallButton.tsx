import { TouchableOpacity, Text, View } from 'react-native';
import { useHoldPress } from '@hooks/useHoldPress';
import { makeCall } from '@utils/callHelper';

interface Props {
  phone: string;
  label?: string;
}

export function HoldToCallButton({ phone, label = 'Hold to Call' }: Props) {
  const { progress, startHold, cancelHold } = useHoldPress(() => makeCall(phone), 1500);

  return (
    <TouchableOpacity
      onPressIn={startHold} onPressOut={cancelHold}
      className="bg-emergency rounded-2xl flex-row items-center justify-center py-4 px-6"
      activeOpacity={1}
    >
      <View className="w-8 h-8 rounded-full border-2 border-white items-center justify-center mr-3"
        style={{ borderWidth: 2 + progress * 2 }}>
        <Text className="text-white">📞</Text>
      </View>
      <Text className="text-white font-bold text-base">{label}</Text>
    </TouchableOpacity>
  );
}
