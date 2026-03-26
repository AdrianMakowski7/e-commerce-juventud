import { create } from 'zustand';
import { Order } from '@/interfaces';
import api from '@/lib/config/axios';

interface OrdersState {
  orders: Order[];
  selectedOrder: Order | null;
  isLoading: boolean;
  error: string | null;
  fetchOrders: () => Promise<void>;
  fetchOrderById: (id: string) => Promise<void>;
  createOrder: (orderData: any) => Promise<Order>;
  updateOrderStatus: (id: string, status: string) => Promise<void>;
}

export const useOrdersStore = create<OrdersState>((set) => ({
  orders: [],
  selectedOrder: null,
  isLoading: false,
  error: null,

  fetchOrders: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/orders');
      // La API devuelve { data: [...], meta: {...} }
      const ordersData = Array.isArray(response.data) ? response.data : (response.data.data || []);
      set({ orders: ordersData, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  fetchOrderById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get(`/orders/${id}`);
      set({ selectedOrder: response.data, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  createOrder: async (orderData: any) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/orders', orderData);
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  updateOrderStatus: async (id: string, status: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.patch(`/orders/${id}/status`, { status });
      set((state) => ({
        orders: state.orders.map((order) =>
          order.id === id ? response.data : order
        ),
        isLoading: false,
      }));
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },
}));
