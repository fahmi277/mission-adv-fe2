import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, AuthResponse, LoginRequest, RegisterRequest } from '../types/user';
import APIService from '../services/api';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

interface AuthActions {
  login: (credentials: LoginRequest) => Promise<boolean>;
  register: (userData: RegisterRequest) => Promise<boolean>;
  logout: () => void;
  clearError: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setUser: (user: User) => void;
}

interface AuthStore extends AuthState, AuthActions {}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      loading: false,
      error: null,

      // Actions
      login: async (credentials: LoginRequest): Promise<boolean> => {
        set({ loading: true, error: null });
        
        try {
          const response: AuthResponse = await APIService.login(credentials);
          
          if (response.success && response.user) {
            set({
              loading: false,
              error: null,
              user: response.user,
              isAuthenticated: true
            });
            return true;
          } else {
            set({
              loading: false,
              error: response.message || 'Login failed',
              user: null,
              isAuthenticated: false
            });
            return false;
          }
        } catch (error) {
          set({
            loading: false,
            error: 'Terjadi kesalahan saat login',
            user: null,
            isAuthenticated: false
          });
          return false;
        }
      },

      register: async (userData: RegisterRequest): Promise<boolean> => {
        set({ loading: true, error: null });
        
        try {
          const response: AuthResponse = await APIService.register(userData);
          
          if (response.success && response.user) {
            set({
              loading: false,
              error: null,
              user: response.user,
              isAuthenticated: true
            });
            return true;
          } else {
            set({
              loading: false,
              error: response.message || 'Registration failed',
              user: null,
              isAuthenticated: false
            });
            return false;
          }
        } catch (error) {
          set({
            loading: false,
            error: 'Terjadi kesalahan saat registrasi',
            user: null,
            isAuthenticated: false
          });
          return false;
        }
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          error: null,
          loading: false
        });
      },

      clearError: () => {
        set({ error: null });
      },

      setLoading: (loading: boolean) => {
        set({ loading });
      },

      setError: (error: string | null) => {
        set({ error });
      },

      setUser: (user: User) => {
        set({ user, isAuthenticated: true });
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated
      }),
    }
  )
);
