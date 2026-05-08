import { Linking } from 'react-native';

export const makeCall = async (phoneNumber: string): Promise<void> => {
  const url      = `tel:${phoneNumber}`;
  const canOpen  = await Linking.canOpenURL(url);
  if (canOpen) await Linking.openURL(url);
};
