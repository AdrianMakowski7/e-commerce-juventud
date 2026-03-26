import { create } from 'zustand';
import api from '@/lib/config/axios';
import { Statistics, User, Coupon } from '@/interfaces';

interface AdminState {
  statistics: Statistics | null;
  users: User[];
  coupons: Coupon[];
  isLoading: boolean;
  error: string | null;

  // Statistics
  fetchStatistics: () => Promise<void>;

  // Users
  fetchUsers: () => Promise<void>;
  updateUserAdmin: (userId: string, isAdmin: boolean) => Promise<void>;
  updateUserActive: (userId: string, isActive: boolean) => Promise<void>;

  // Coupons
  fetchCoupons: () => Promise<void>;
  createCoupon: (data: any) => Promise<void>;
  updateCoupon: (id: string, data: any) => Promise<void>;
  deleteCoupon: (id: string) => Promise<void>;

  // Clear error
  clearError: () => void;
}

export const useAdminStore = create<AdminState>((set, get) => ({
  statistics: null,
  users: [],
  coupons: [],
  isLoading: false,
  error: null,

  fetchStatistics: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/statistics/dashboard');
      set({ statistics: response.data, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Error al cargar estadísticas',
        isLoading: false,
      });
    }
  },

  fetchUsers: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/auth/users');
      set({ users: response.data, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Error al cargar usuarios',
        isLoading: false,
      });
    }
  },

  updateUserAdmin: async (userId: string, isAdmin: boolean) => {
    set({ isLoading: true, error: null });
    try {
      await api.patch(`/auth/users/${userId}`, { isAdmin });
      const users = get().users.map((u) =>
        u.id === userId ? { ...u, isAdmin } : u
      );
      set({ users, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Error al actualizar usuario',
        isLoading: false,
      });
      throw error;
    }
  },

  updateUserActive: async (userId: string, isActive: boolean) => {
    set({ isLoading: true, error: null });
    try {
      await api.patch(`/auth/users/${userId}`, { isActive });
      const users = get().users.map((u) =>
        u.id === userId ? { ...u, isActive } : u
      );
      set({ users, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Error al actualizar usuario',
        isLoading: false,
      });
      throw error;
    }
  },

  fetchCoupons: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/coupons');
      // La API devuelve { coupons: [...], total: N }
      const couponsData = Array.isArray(response.data) ? response.data : (response.data.coupons || []);
      set({ coupons: couponsData, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Error al cargar cupones',
        isLoading: false,
      });
    }
  },

  createCoupon: async (data: any) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/coupons', data);
      set({
        coupons: [...get().coupons, response.data],
        isLoading: false,
      });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Error al crear cupón',
        isLoading: false,
      });
      throw error;
    }
  },

  updateCoupon: async (id: string, data: any) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.patch(`/coupons/${id}`, data);
      const coupons = get().coupons.map((c) =>
        c.id === id ? response.data : c
      );
      set({ coupons, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Error al actualizar cupón',
        isLoading: false,
      });
      throw error;
    }
  },

  deleteCoupon: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await api.delete(`/coupons/${id}`);
      const coupons = get().coupons.filter((c) => c.id !== id);
      set({ coupons, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Error al eliminar cupón',
        isLoading: false,
      });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));
