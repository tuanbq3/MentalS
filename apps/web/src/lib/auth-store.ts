'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole =
  | 'STUDENT'
  | 'TEACHER'
  | 'COUNSELOR'
  | 'PRINCIPAL'
  | 'ADMIN'
  | 'SUPER_ADMIN';

export interface SessionUser {
  id: string;
  schoolId: string;
  username: string;
  displayName: string;
  role: UserRole;
}

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: SessionUser | null;
  hasHydrated: boolean;
  setHasHydrated: (val: boolean) => void;
  setSession: (accessToken: string, refreshToken: string, user: SessionUser) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      hasHydrated: false,
      setHasHydrated: (val) => set({ hasHydrated: val }),
      setSession: (accessToken, refreshToken, user) =>
        set({ accessToken, refreshToken, user }),
      clearSession: () => set({ accessToken: null, refreshToken: null, user: null }),
    }),
    {
      name: 'mentals-auth',
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
