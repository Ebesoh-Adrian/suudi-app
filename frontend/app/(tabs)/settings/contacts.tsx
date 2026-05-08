import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useContacts } from '@hooks/useContacts';

export default function ContactsSettings() {
  const router = useRouter();
  const { contacts, hiddenIds, customContacts, hideContact, showContact, addCustomContact, removeCustomContact } = useContacts();
  const [adding, setAdding] = useState(false);
  const [name,  setName]   = useState('');
  const [phone, setPhone]  = useState('');
  const [role,  setRole]   = useState('');

  const handleAdd = async () => {
    if (!name || !phone) return;
    await addCustomContact({ id: `custom_${Date.now()}`, name, phone, role, zone: '', isUserAdded: true });
    setAdding(false); setName(''); setPhone(''); setRole('');
  };

  return (
    <SafeAreaView className="flex-1 bg-off-white" edges={['top']}>
      <View className="bg-purple-deep px-5 pt-4 pb-4 flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Text className="text-white text-2xl">←</Text>
        </TouchableOpacity>
        <Text className="text-white text-xl font-bold">Trusted Contacts</Text>
      </View>

      <ScrollView className="flex-1 px-5 pt-4" showsVerticalScrollIndicator={false}>
        <Text className="text-text-muted text-xs uppercase tracking-widest mb-3 font-semibold">PRE-LOADED CONTACTS</Text>
        {contacts?.trustedContacts?.map((c) => {
          const isHidden = hiddenIds.includes(c.id);
          return (
            <View key={c.id} className="bg-white rounded-2xl mb-3 p-4 flex-row items-center shadow-sm"
              style={{ opacity: isHidden ? 0.5 : 1 }}>
              <View className="w-10 h-10 rounded-full bg-purple-primary items-center justify-center mr-3">
                <Text className="text-white font-bold text-sm">{c.name.slice(0,2).toUpperCase()}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-text-dark font-bold text-base">{c.name}</Text>
                <Text className="text-text-muted text-xs">{c.role}</Text>
                <Text className="text-text-muted text-xs">{c.zone}</Text>
                {isHidden && <Text className="text-emergency text-xs mt-0.5">Hidden from Emergency Hub</Text>}
              </View>
              <TouchableOpacity onPress={() => isHidden ? showContact(c.id) : hideContact(c.id)}
                className="p-2">
                <Text style={{ fontSize: 20 }}>{isHidden ? '👁‍🗨' : '👁'}</Text>
              </TouchableOpacity>
            </View>
          );
        })}

        <Text className="text-text-muted text-xs uppercase tracking-widest mb-3 mt-4 font-semibold">YOUR CONTACTS</Text>
        {customContacts.map((c) => (
          <View key={c.id} className="bg-white rounded-2xl mb-3 p-4 flex-row items-center shadow-sm">
            <View className="w-10 h-10 rounded-full bg-teal items-center justify-center mr-3">
              <Text className="text-white font-bold text-sm">{c.name.slice(0,2).toUpperCase()}</Text>
            </View>
            <View className="flex-1">
              <Text className="text-text-dark font-bold text-base">{c.name}</Text>
              <Text className="text-text-muted text-xs">{c.phone}</Text>
            </View>
            <TouchableOpacity onPress={() => removeCustomContact(c.id)} className="p-2">
              <Text className="text-emergency text-lg">✕</Text>
            </TouchableOpacity>
          </View>
        ))}

        {adding ? (
          <View className="bg-white rounded-2xl p-4 mb-3 shadow-sm">
            <TextInput placeholder="Name" value={name} onChangeText={setName}
              className="border border-gray-200 rounded-xl px-4 py-3 mb-2 text-text-dark" />
            <TextInput placeholder="Phone number" value={phone} onChangeText={setPhone}
              keyboardType="phone-pad"
              className="border border-gray-200 rounded-xl px-4 py-3 mb-2 text-text-dark" />
            <TextInput placeholder="Role (optional)" value={role} onChangeText={setRole}
              className="border border-gray-200 rounded-xl px-4 py-3 mb-3 text-text-dark" />
            <View className="flex-row gap-3">
              <TouchableOpacity onPress={handleAdd} className="flex-1 bg-teal rounded-xl py-3">
                <Text className="text-white font-bold text-center">Save</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setAdding(false)} className="flex-1 border border-gray-200 rounded-xl py-3">
                <Text className="text-text-muted text-center">Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <TouchableOpacity onPress={() => setAdding(true)}
            className="border-2 border-dashed border-teal rounded-2xl p-5 items-center mb-3"
            activeOpacity={0.8}>
            <Text className="text-teal text-2xl mb-1">+</Text>
            <Text className="text-teal font-semibold">Add someone you trust</Text>
          </TouchableOpacity>
        )}
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
}
