import { ExpoConfig, ConfigContext } from 'expo/config';

const plugins: any[] = [
  'expo-router',
  'expo-secure-store',
  [
    'expo-screen-capture',
    { preventScreenCapture: true }
  ],
];

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Community Guide',
  slug: 'suudi',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icons/icon.png',
  userInterfaceStyle: 'light',
  splash: {
    image: './assets/icons/splash.png',
    resizeMode: 'contain',
    backgroundColor: '#3B0764',
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/icons/adaptive-icon.png',
      backgroundColor: '#3B0764',
    },
    package: 'com.suudi.communityguide',
    versionCode: 1,
    permissions: ['android.permission.SEND_SMS', 'android.permission.CALL_PHONE'],
  },
  ios: {
    bundleIdentifier: 'com.suudi.communityguide',
    supportsTablet: false,
  },
  plugins,
  extra: {
    eas: { projectId: 'YOUR_EAS_PROJECT_ID' },
  },
  scheme: 'communityguide',
});
