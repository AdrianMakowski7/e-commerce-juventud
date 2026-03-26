'use client';

import React, { useEffect, useState, Suspense } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  CircularProgress,
  Pagination,
  Paper,
  Chip,
} from '@mui/material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import CartDrawer from '@/components/CartDrawer';
import { useProductsStore } from '@/lib/stores/productsStore';
import { useSearchParams } from 'next/navigation';

function StoreContent() {
  const searchParams = useSearchParams();
  const {
    products,
    categories,
    isLoading,
    pagination,
    filters,
    fetchProducts,
    fetchCategories,
    setFilters,
  } = useProductsStore();

  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const applyFilters = async () => {
      await fetchCategories();

      // Apply filters from URL params
      const categorySlug = searchParams.get('category');
      const search = searchParams.get('search');
      const isFeatured = searchParams.get('isFeatured');
      const isOnSale = searchParams.get('isOnSale');

      const newFilters: any = {};

      // If category slug is provided, find the category ID
      if (categorySlug && categories.length > 0) {
        const category = categories.find(cat => cat.slug === categorySlug);
        if (category) {
          newFilters.categoryId = category.id;
        }
      }

      if (search) newFilters.search = search;
      if (isFeatured) newFilters.isFeatured = true;
      if (isOnSale) newFilters.isOnSale = true;

      if (Object.keys(newFilters).length > 0) {
        setFilters(newFilters);
      } else {
        fetchProducts(1);
      }
    };

    applyFilters();
  }, [searchParams, categories.length]);

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    fetchProducts(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryFilter = (categoryId: string | undefined) => {
    setFilters({ categoryId });
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar onCartOpen={() => setCartOpen(true)} />

      {/* Filters Section */}
      <Box sx={{ bgcolor: 'background.paper', py: 3, borderBottom: 2, borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            {/* Categories */}
            {categories.length > 0 && (
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
                <Chip
                  label="Todas"
                  onClick={() => handleCategoryFilter(undefined)}
                  color={!filters.categoryId ? 'secondary' : 'default'}
                  variant={!filters.categoryId ? 'filled' : 'outlined'}
                  sx={{ fontWeight: 600, fontSize: '0.875rem' }}
                />
                {categories.map((category) => (
                  <Chip
                    key={category.id}
                    label={category.name}
                    onClick={() => handleCategoryFilter(category.id)}
                    color={filters.categoryId === category.id ? 'secondary' : 'default'}
                    variant={filters.categoryId === category.id ? 'filled' : 'outlined'}
                    sx={{ fontWeight: 600, fontSize: '0.875rem' }}
                  />
                ))}
              </Box>
            )}

            {/* Quick Filters */}
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
              <Chip
                label="Destacados"
                icon={<span>⭐</span>}
                onClick={() => setFilters({ ...filters, isFeatured: filters.isFeatured ? undefined : true })}
                color={filters.isFeatured ? 'primary' : 'default'}
                variant={filters.isFeatured ? 'filled' : 'outlined'}
                sx={{ fontWeight: 600 }}
              />
              <Chip
                label="Ofertas"
                icon={<span>🔥</span>}
                onClick={() => setFilters({ ...filters, isOnSale: filters.isOnSale ? undefined : true })}
                color={filters.isOnSale ? 'error' : 'default'}
                variant={filters.isOnSale ? 'filled' : 'outlined'}
                sx={{ fontWeight: 600 }}
              />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Products Grid */}
      <Container maxWidth="lg" sx={{ py: 6, flexGrow: 1 }}>
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress size={60} />
          </Box>
        ) : products.length === 0 ? (
          <Paper sx={{ p: 8, textAlign: 'center' }}>
            <Typography variant="h5" color="text.secondary" gutterBottom>
              No se encontraron productos
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Intenta ajustar los filtros de búsqueda
            </Typography>
          </Paper>
        ) : (
          <>
            <Grid container spacing={3}>
              {products.map((product) => (
                <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
                  <ProductCard product={product} onAddToCart={() => setCartOpen(true)} />
                </Grid>
              ))}
            </Grid>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                <Pagination
                  count={pagination.totalPages}
                  page={pagination.page}
                  onChange={handlePageChange}
                  color="secondary"
                  size="large"
                  showFirstButton
                  showLastButton
                />
              </Box>
            )}
          </>
        )}
      </Container>

      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </Box>
  );
}

export default function StorePage() {
  return (
    <Suspense fallback={
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
      </Box>
    }>
      <StoreContent />
    </Suspense>
  );
}
