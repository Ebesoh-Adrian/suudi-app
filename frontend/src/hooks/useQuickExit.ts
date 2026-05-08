import { useRouter } from 'expo-router';
import { Routes } from '@constants/routes';

export const useQuickExit = () => {
  const router = useRouter();
  const exit   = () => router.replace(Routes.decoy as any);
  return { exit };
};
