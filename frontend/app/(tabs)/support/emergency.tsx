import { View, Text, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useLanguage } from '@hooks/useLanguage';
import { useContacts } from '@hooks/useContacts';
import { useHoldPress } from '@hooks/useHoldPress';
import { makeCall } from '@utils/callHelper';
import { sendSMSAlert } from '@utils/smsHelper';

function HoldSendButton({ onSend }: { onSend: () => void }) {
  const { t, language } = useLanguage();
  const { progress, startHold, cancelHold } = useHoldPress(onSend, 3000);
  return (
    <TouchableOpacity
      onPressIn={startHold} onPressOut={cancelHold}
      className="bg-emergency rounded-2xl p-4 flex-row items-center justify-center mt-4"
      activeOpacity={1}
    >
      <View className="w-10 h-10 rounded-full border-2 border-white items-center justify-center mr-3">
        <View className="w-7 h-7 rounded-full bg-white/30" style={{ transform: [{ scale: progress }] }} />
        <Text className="absolute text-white text-sm">🆘</Text>
      </View>
      <Text className="text-white font-bold text-base">{t.emergency.sendAlert}</Text>
    </TouchableOpacity>
  );
}

export default function EmergencyHub() {
  const router = useRouter();
  const { t, language } = useLanguage();
  const { contacts, hiddenIds } = useContacts();
  const [showModal, setShowModal] = useState(false);

  const visibleTrusted = contacts?.trustedContacts?.filter(c => !hiddenIds.includes(c.id)) ?? [];
  const allPhones = visibleTrusted.map(c => c.phone);

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: '#1A0000' }} edges={['top']}>
      {/* Red header */}
      <View className="bg-emergency px-5 pt-4 pb-4 flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Text className="text-3xl mr-2">🆘</Text>
          <Text className="text-white text-xl font-bold">{t.emergency.title}</Text>
        </View>
        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-white/70 text-sm">← Back</Text>
        </TouchableOpacity>
      </View>
      <Text className="text-white/90 text-sm italic text-center py-2 px-5">{t.emergency.safeMessage}</Text>

      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
        {/* Police */}
        {contacts?.police?.map((p, i) => (
          <View key={i} className="bg-white/10 rounded-2xl p-4 mb-3 flex-row items-center border border-white/20">
            <View className="w-1 absolute left-0 top-0 bottom-0 rounded-l-2xl bg-emergency" />
            <Text className="text-2xl ml-3 mr-3">🚔</Text>
            <View className="flex-1">
              <Text className="text-white font-bold text-base">{p.name}</Text>
              <Text className="text-purple-soft text-xs">{p.zone}</Text>
            </View>
            <TouchableOpacity onPress={() => makeCall(p.phone)} className="bg-emergency px-4 py-2 rounded-xl">
              <Text className="text-white font-bold text-sm">{t.emergency.callNow}</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* Hotlines */}
        {contacts?.hotlines?.map((h, i) => (
          <View key={i} className="bg-white/10 rounded-2xl p-4 mb-3 flex-row items-center border border-white/20">
            <View className="w-1 absolute left-0 top-0 bottom-0 rounded-l-2xl bg-purple-primary" />
            <Text className="text-2xl ml-3 mr-3">📞</Text>
            <View className="flex-1">
              <Text className="text-white font-bold text-base">{h.name}</Text>
              <Text className="text-purple-soft text-xs">{h.description}</Text>
            </View>
            <TouchableOpacity onPress={() => makeCall(h.phone)} className="bg-purple-primary px-4 py-2 rounded-xl">
              <Text className="text-white font-bold text-sm">{t.emergency.callNow}</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* NGOs */}
        {contacts?.ngos?.map((n, i) => (
          <View key={i} className="bg-white/10 rounded-2xl p-4 mb-3 flex-row items-center border border-white/20">
            <View className="w-1 absolute left-0 top-0 bottom-0 rounded-l-2xl bg-teal" />
            <Text className="text-2xl ml-3 mr-3">🏢</Text>
            <View className="flex-1">
              <Text className="text-white font-bold text-base">{n.name}</Text>
              <Text className="text-purple-soft text-xs">{n.zone}</Text>
            </View>
            <TouchableOpacity onPress={() => makeCall(n.phone)} className="bg-teal px-3 py-2 rounded-xl">
              <Text className="text-white font-bold text-xs">Call</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* Trusted contacts */}
        {visibleTrusted.map((c) => (
          <View key={c.id} className="bg-white/10 rounded-2xl p-4 mb-3 flex-row items-center border border-white/20">
            <View className="w-1 absolute left-0 top-0 bottom-0 rounded-l-2xl bg-amber" />
            <Text className="text-2xl ml-3 mr-3">👤</Text>
            <View className="flex-1">
              <Text className="text-white font-bold text-base">{c.name}</Text>
              <Text className="text-purple-soft text-xs">{c.role} · {c.zone}</Text>
            </View>
            <View className="gap-1">
              <TouchableOpacity onPress={() => makeCall(c.phone)} className="bg-teal px-3 py-1.5 rounded-lg">
                <Text className="text-white text-xs font-bold">Call</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => sendSMSAlert([c.phone], language)} className="bg-purple-primary px-3 py-1.5 rounded-lg">
                <Text className="text-white text-xs font-bold">SMS</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <HoldSendButton onSend={() => setShowModal(true)} />
        <View className="h-8" />
      </ScrollView>

      {/* SMS Confirm Modal */}
      <Modal visible={showModal} transparent animationType="fade">
        <View className="flex-1 bg-black/60 items-center justify-center px-6">
          <View className="bg-white rounded-3xl p-6 w-full max-w-sm">
            <Text className="text-4xl text-center mb-3">🔒</Text>
            <Text className="text-text-dark text-xl font-bold text-center mb-4">{t.smsModal.title}</Text>
            <View className="bg-gray-100 rounded-xl p-4 mb-2">
              <Text className="text-text-muted text-base italic text-center">{t.smsModal.message}</Text>
            </View>
            <Text className="text-text-muted text-xs text-center mb-6">{t.smsModal.recipients(allPhones.length)}</Text>
            <TouchableOpacity
              onPress={() => { sendSMSAlert(allPhones, language); setShowModal(false); }}
              className="bg-emergency rounded-2xl py-4 mb-3"
            >
              <Text className="text-white font-bold text-center text-base">{t.smsModal.hold}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowModal(false)} className="py-3 border border-gray-200 rounded-2xl">
              <Text className="text-text-muted text-center text-base">{t.smsModal.cancel}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
