import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

type AuthState = {
  user: any | null;
  role: 'user' | 'admin' | null;
  loading: boolean;
  setUser: (user: any) => void;
  logout: () => Promise<void>;
  loadUser: () => Promise<void>;
};

export const useAuthStore = create<AuthState>(set => ({
  user: null,
  role: null,
  loading: true,

  setUser: user => {
    set({
      user,
      role: user.role,   // 👈 IMPORTANT
      loading: false,
    });
  },

  logout: async () => {
    await AsyncStorage.clear();   // 👈 CLEAR STORAGE
    set({
      user: null,
      role: null,                // 👈 CLEAR ROLE
      loading: false,
    });
  },

  loadUser: async () => {
    const storedUser = await AsyncStorage.getItem('user');

    if (storedUser) {
      const user = JSON.parse(storedUser);
      set({
        user,
        role: user.role,
        loading: false,
      });
    } else {
      set({
        user: null,
        role: null,
        loading: false,
      });
    }
  },
}));
