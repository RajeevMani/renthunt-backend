import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuthStore } from '../store/auth.store';

export const logout = async () => {
  await useAuthStore.getState().logout();
};
