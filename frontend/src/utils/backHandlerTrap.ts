import { BackHandler } from 'react-native';
import { useEffect } from 'react';

// Trap back button on decoy screen — never escape back to app
export const useBackHandlerTrap = () => {
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => true); // blocks back
    return () => sub.remove();
  }, []);
};
