import { create } from 'zustand';
import { Product, ProductCategory } from '@/interfaces';
import api from '@/lib/config/axios';

interface ProductsState {
  products: Product[];
  categories: ProductCategory[];
  selectedProduct: Product | null;
  isLoading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  filters: {
    categoryId?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    isFeatured?: boolean;
    isOnSale?: boolean;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  };
  fetchProducts: (page?: number) => Promise<void>;
  fetchProductBySlug: (slug: string) => Promise<void>;
  fetchCategories: () => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  setFilters: (filters: Partial<ProductsState['filters']>) => void;
  clearFilters: () => void;
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  categories: [],
  selectedProduct: null,
  isLoading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0,
  },
  filters: {},

  fetchProducts: async (page = 1) => {
    set({ isLoading: true, error: null });
    try {
      const { filters, pagination } = get();
      const response = await api.get('/products', {
        params: {
          ...filters,
          page,
          limit: pagination.limit,
        },
      });
      console.log('Products response:', response.data);
      console.log('Products data:', response.data.data);
      set({
        products: response.data.data,
        pagination: {
          page: response.data.meta.page,
          limit: response.data.meta.limit,
          total: response.data.meta.total,
          totalPages: response.data.meta.totalPages,
        },
        isLoading: false,
      });
    } catch (error: any) {
      console.error('Error fetching products:', error);
      set({ error: error.message, isLoading: false });
    }
  },

  fetchProductBySlug: async (slug: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get(`/products/slug/${slug}`);
      set({ selectedProduct: response.data, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  fetchCategories: async () => {
    try {
      const response = await api.get('/categories');
      set({ categories: response.data });
    } catch (error: any) {
      console.error('Error fetching categories:', error);
    }
  },

  deleteProduct: async (id: string) => {
    try {
      await api.delete(`/products/${id}`);
      const { products } = get();
      set({ products: products.filter(p => p.id !== id) });
    } catch (error: any) {
      throw error;
    }
  },

  setFilters: (newFilters) => {
    set({ filters: { ...get().filters, ...newFilters } });
    get().fetchProducts(1);
  },

  clearFilters: () => {
    set({ filters: {} });
    get().fetchProducts(1);
  },
}));
