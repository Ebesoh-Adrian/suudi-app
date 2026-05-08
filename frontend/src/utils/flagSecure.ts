import { Platform } from 'react-native';

let FlagSecure: any = null;
try { FlagSecure = require('react-native-flag-secure'); } catch {}

export const enableFlagSecure = () => {
  if (Platform.OS === 'android' && FlagSecure?.activate) FlagSecure.activate();
};

export const disableFlagSecure = () => {
  if (Platform.OS === 'android' && FlagSecure?.deactivate) FlagSecure.deactivate();
};
