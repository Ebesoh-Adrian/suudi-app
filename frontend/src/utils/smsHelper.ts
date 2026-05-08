import { Linking } from 'react-native';
import type { LanguageCode } from '@constants/languages';

const SMS_MESSAGES: Record<LanguageCode, string> = {
  en: 'I need help, please come to me.',
  ff: 'Mbede ballal, arto a am.',
  pc: 'I need help, please come meet me.',
};

export const sendSMSAlert = async (
  phones: string[],
  lang:   LanguageCode
): Promise<void> => {
  const body    = encodeURIComponent(SMS_MESSAGES[lang]);
  const numbers = phones.join(';');
  const url     = `sms:${numbers}?body=${body}`;
  const canOpen = await Linking.canOpenURL(url);
  if (canOpen) await Linking.openURL(url);
};
