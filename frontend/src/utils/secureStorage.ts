import * as SecureStore from 'expo-secure-store';

export const secureSet = async (key: string, value: string): Promise<void> => {
  try { await SecureStore.setItemAsync(key, value); } catch (e) { console.warn('SecureStore set error', e); }
};

export const secureGet = async (key: string): Promise<string | null> => {
  try { return await SecureStore.getItemAsync(key); } catch (e) { return null; }
};

export const secureDelete = async (key: string): Promise<void> => {
  try { await SecureStore.deleteItemAsync(key); } catch (e) {}
};
