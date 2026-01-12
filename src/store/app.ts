import { create } from 'zustand';

interface AppState {
  theme: 'light' | 'dark' | 'system';
  language: string;
  isOnline: boolean;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setLanguage: (language: string) => void;
  setOnlineStatus: (isOnline: boolean) => void;
}

export const useAppStore = create<AppState>(set => ({
  theme: 'system',
  language: 'en',
  isOnline: true,
  setTheme: theme => set({ theme }),
  setLanguage: language => set({ language }),
  setOnlineStatus: isOnline => set({ isOnline }),
}));
