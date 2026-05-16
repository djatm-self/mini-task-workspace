import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LoginResponse, User } from '../features/auth/types';

type AuthState = {
  token: string | null;
  user: User | null;
  setAuth: (auth: LoginResponse) => void;
  login: (auth: LoginResponse) => void;
  logout: () => void;
};

// 全局登录态 store：保存 token/user，并用 persist 支持刷新后保留。
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setAuth: (auth) => set({ token: auth.token, user: auth.user }),
      login: (auth) => set({ token: auth.token, user: auth.user }),
      logout: () => set({ token: null, user: null }),
    }),
    {
      name: 'mini-task-auth',
      partialize: (state) => ({ token: state.token, user: state.user }),
    },
  ),
);
