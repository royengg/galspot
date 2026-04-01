import { create } from 'zustand';

type SessionState = {
  accessToken: string | null;
  onboardingCompleted: boolean;
  setAccessToken: (token: string | null) => void;
  completeOnboarding: () => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  accessToken: null,
  onboardingCompleted: false,
  setAccessToken: (accessToken) => set({ accessToken }),
  completeOnboarding: () => set({ onboardingCompleted: true }),
}));
