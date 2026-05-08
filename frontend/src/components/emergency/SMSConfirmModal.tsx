import { Modal, View, Text, TouchableOpacity } from 'react-native';
import { useLanguage } from '@hooks/useLanguage';
import { sendSMSAlert } from '@utils/smsHelper';

interface Props {
  visible: boolean;
  phones: string[];
  onClose: () => void;
  onSent?: () => void;
}

export function SMSConfirmModal({ visible, phones, onClose, onSent }: Props) {
  const { t, language } = useLanguage();

  const handleSend = async () => {
    await sendSMSAlert(phones, language);
    onSent?.();
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 bg-black/60 items-center justify-center px-6">
        <View className="bg-white rounded-3xl p-6 w-full max-w-sm">
          <Text className="text-4xl text-center mb-3">🔒</Text>
          <Text className="text-text-dark text-xl font-bold text-center mb-4">{t.smsModal.title}</Text>
          <View className="bg-gray-100 rounded-xl p-4 mb-2">
            <Text className="text-text-muted text-base italic text-center">{t.smsModal.message}</Text>
          </View>
          <Text className="text-text-muted text-xs text-center mb-6">{t.smsModal.recipients(phones.length)}</Text>
          <TouchableOpacity onPress={handleSend} className="bg-emergency rounded-2xl py-4 mb-3">
            <Text className="text-white font-bold text-center text-base">Send Now</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onClose} className="py-3 border border-gray-200 rounded-2xl">
            <Text className="text-text-muted text-center">{t.smsModal.cancel}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
