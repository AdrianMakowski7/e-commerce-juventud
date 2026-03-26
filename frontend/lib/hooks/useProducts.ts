import { useProductsStore } from '@/lib/stores/productsStore';
import { useEffect } from 'react';

export const useProducts = (autoFetch: boolean = true) => {
  const productsStore = useProductsStore();

  useEffect(() => {
    if (autoFetch) {
      productsStore.fetchProducts(1);
      productsStore.fetchCategories();
    }
  }, [autoFetch]);

  const searchProducts = (query: string) => {
    productsStore.setFilters({ search: query });
  };

  const filterByCategory = (categoryId?: string) => {
    productsStore.setFilters({ categoryId });
  };

  const filterByPrice = (minPrice?: number, maxPrice?: number) => {
    productsStore.setFilters({ minPrice, maxPrice });
  };

  const filterByFeatured = (isFeatured: boolean) => {
    productsStore.setFilters({ isFeatured });
  };

  const filterByOnSale = (isOnSale: boolean) => {
    productsStore.setFilters({ isOnSale });
  };

  const sortProducts = (sortBy: string, sortOrder: 'asc' | 'desc' = 'asc') => {
    productsStore.setFilters({ sortBy, sortOrder });
  };

  const resetFilters = () => {
    productsStore.clearFilters();
  };

  return {
    ...productsStore,
    searchProducts,
    filterByCategory,
    filterByPrice,
    filterByFeatured,
    filterByOnSale,
    sortProducts,
    resetFilters,
  };
};
