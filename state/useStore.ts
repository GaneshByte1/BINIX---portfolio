import { create } from 'zustand';

interface AppState {
  isMenuOpen: boolean;
  toggleMenu: () => void;
  currentSection: string;
  setCurrentSection: (section: string) => void;
}

export const useStore = create<AppState>((set) => ({
  isMenuOpen: false,
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  currentSection: 'home',
  setCurrentSection: (section: string) => set({ currentSection: section }),
}));
