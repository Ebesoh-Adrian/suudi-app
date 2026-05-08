import { TouchableOpacity, Text, View } from 'react-native';
import { useHoldPress } from '@hooks/useHoldPress';
import { useLanguage } from '@hooks/useLanguage';
import { sendSMSAlert } from '@utils/smsHelper';

interface Props {
  phones: string[];
  onSent?: () => void;
  label?: string;
}

export function HoldToSendSMS({ phones, onSent, label = 'Hold 3s to Send Alert' }: Props) {
  const { language } = useLanguage();
  const { progress, startHold, cancelHold } = useHoldPress(async () => {
    await sendSMSAlert(phones, language);
    onSent?.();
  }, 3000);

  const pct = Math.round(progress * 100);

  return (
    <TouchableOpacity
      onPressIn={startHold} onPressOut={cancelHold}
      className="bg-emergency rounded-2xl flex-row items-center p-4"
      activeOpacity={1}
    >
      <View className="w-12 h-12 rounded-full border-2 border-white items-center justify-center mr-4"
        style={{ borderWidth: 2 }}>
        <View className="w-8 h-8 rounded-full bg-white/30" style={{ transform: [{ scale: progress }] }} />
        <Text className="absolute text-white text-lg">🆘</Text>
      </View>
      <View className="flex-1">
        <Text className="text-white font-bold text-base">{label}</Text>
        {progress > 0 && <Text className="text-white/70 text-xs mt-0.5">Sending... {pct}%</Text>}
      </View>
    </TouchableOpacity>
  );
}
