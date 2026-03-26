'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Button,
  Divider,
  Avatar,
  CircularProgress,
  Breadcrumbs,
  Link,
} from '@mui/material';
import {
  Delete,
  Add,
  Remove,
  ShoppingBag,
  ArrowForward,
  NavigateNext,
} from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { useCartStore } from '@/lib/stores/cartStore';
import { formatCurrency } from '@/lib/utils/formatters';
import { useRouter } from 'next/navigation';
import { useSnackbar } from 'notistack';

export default function CartPage() {
  const router = useRouter();
  const { cart, isLoading, updateQuantity, removeItem, getTotal, fetchCart } = useCartStore();
  const { enqueueSnackbar } = useSnackbar();
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  useEffect(() => {
    fetchCart();
  }, []);

  const handleUpdateQuantity = async (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    try {
      await updateQuantity(itemId, newQuantity);
    } catch (error) {
      enqueueSnackbar('Error al actualizar cantidad', { variant: 'error' });
    }
  };

  const handleRemoveItem = async (itemId: string) => {
    try {
      await removeItem(itemId);
      enqueueSnackbar('Producto eliminado del carrito', { variant: 'success' });
    } catch (error) {
      enqueueSnackbar('Error al eliminar producto', { variant: 'error' });
    }
  };

  const handleCheckout = () => {
    router.push('/store/checkout');
  };

  const total = getTotal();
  const itemsCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  const shippingCost = total >= 50000 ? 0 : 5000; // Free shipping over $50,000
  const finalTotal = total + shippingCost;

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar onCartOpen={() => setCartDrawerOpen(true)} />
        <Box
          sx={{
            flexGrow: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CircularProgress size={60} />
        </Box>
        <Footer />
        <CartDrawer open={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar onCartOpen={() => setCartDrawerOpen(true)} />

      <Container maxWidth="lg" sx={{ py: 4, flexGrow: 1 }}>
        {/* Breadcrumbs */}
        <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 3 }}>
          <Link href="/" underline="hover" color="inherit">
            Inicio
          </Link>
          <Link href="/store" underline="hover" color="inherit">
            Tienda
          </Link>
          <Typography color="text.primary">Carrito</Typography>
        </Breadcrumbs>

        {/* Page Title */}
        <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
          <ShoppingBag sx={{ fontSize: 40 }} />
          <Box>
            <Typography variant="h4" fontWeight={700}>
              Mi Carrito
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {itemsCount} {itemsCount === 1 ? 'producto' : 'productos'}
            </Typography>
          </Box>
        </Box>

        {!cart || !cart.items || cart.items.length === 0 ? (
          <Paper sx={{ p: 8, textAlign: 'center' }}>
            <ShoppingBag sx={{ fontSize: 100, color: 'grey.300', mb: 3 }} />
            <Typography variant="h5" gutterBottom>
              Tu carrito esta vacio
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Agrega productos para comenzar tu compra
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => router.push('/store')}
            >
              Ir a la Tienda
            </Button>
          </Paper>
        ) : (
          <Box sx={{ display: 'flex', gap: 4, flexDirection: { xs: 'column', lg: 'row' } }}>
            {/* Cart Items Table */}
            <Box sx={{ flexGrow: 1 }}>
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: 'grey.100' }}>
                      <TableCell>Producto</TableCell>
                      <TableCell align="center">Precio</TableCell>
                      <TableCell align="center">Cantidad</TableCell>
                      <TableCell align="center">Subtotal</TableCell>
                      <TableCell align="center">Acciones</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {cart.items.map((item) => (
                      <TableRow key={item.id} sx={{ '&:last-child td': { border: 0 } }}>
                        {/* Product Info */}
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar
                              variant="rounded"
                              src={
                                item.product.featuredImage ||
                                item.product.images?.[0]?.url ||
                                `https://placehold.co/80x80/000000/FFD700?text=Product`
                              }
                              alt={item.product.name}
                              sx={{ width: 80, height: 80 }}
                            />
                            <Box>
                              <Typography
                                variant="subtitle1"
                                fontWeight={600}
                                sx={{
                                  cursor: 'pointer',
                                  '&:hover': { color: 'primary.main' },
                                }}
                                onClick={() => router.push(`/store/${item.product.slug}`)}
                              >
                                {item.product.name}
                              </Typography>
                              {item.product.category && (
                                <Typography variant="body2" color="text.secondary">
                                  {item.product.category.name}
                                </Typography>
                              )}
                              {item.product.stock <= item.product.lowStockThreshold && (
                                <Typography variant="caption" color="warning.main">
                                  Pocas unidades disponibles
                                </Typography>
                              )}
                            </Box>
                          </Box>
                        </TableCell>

                        {/* Price */}
                        <TableCell align="center">
                          <Typography variant="body1" fontWeight={600}>
                            {formatCurrency(item.priceSnapshot)}
                          </Typography>
                        </TableCell>

                        {/* Quantity */}
                        <TableCell align="center">
                          <Box
                            sx={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              border: 1,
                              borderColor: 'grey.300',
                              borderRadius: 1,
                            }}
                          >
                            <IconButton
                              size="small"
                              onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                            >
                              <Remove fontSize="small" />
                            </IconButton>
                            <Typography
                              sx={{
                                px: 2,
                                py: 0.5,
                                fontWeight: 600,
                                minWidth: 40,
                                textAlign: 'center',
                              }}
                            >
                              {item.quantity}
                            </Typography>
                            <IconButton
                              size="small"
                              onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                              disabled={item.quantity >= item.product.stock}
                            >
                              <Add fontSize="small" />
                            </IconButton>
                          </Box>
                        </TableCell>

                        {/* Subtotal */}
                        <TableCell align="center">
                          <Typography variant="body1" fontWeight={700}>
                            {formatCurrency(item.priceSnapshot * item.quantity)}
                          </Typography>
                        </TableCell>

                        {/* Actions */}
                        <TableCell align="center">
                          <IconButton
                            color="error"
                            onClick={() => handleRemoveItem(item.id)}
                          >
                            <Delete />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              {/* Continue Shopping Button */}
              <Box sx={{ mt: 3 }}>
                <Button
                  variant="outlined"
                  onClick={() => router.push('/store')}
                >
                  Seguir Comprando
                </Button>
              </Box>
            </Box>

            {/* Order Summary */}
            <Box sx={{ width: { xs: '100%', lg: 380 } }}>
              <Paper sx={{ p: 3, position: 'sticky', top: 100 }}>
                <Typography variant="h5" fontWeight={700} gutterBottom>
                  Resumen del Pedido
                </Typography>

                <Divider sx={{ my: 2 }} />

                {/* Subtotal */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    mb: 2,
                  }}
                >
                  <Typography variant="body1">Subtotal</Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {formatCurrency(total)}
                  </Typography>
                </Box>

                {/* Shipping */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    mb: 2,
                  }}
                >
                  <Typography variant="body1">Envio</Typography>
                  <Typography
                    variant="body1"
                    fontWeight={600}
                    color={shippingCost === 0 ? 'success.main' : 'inherit'}
                  >
                    {shippingCost === 0 ? 'GRATIS' : formatCurrency(shippingCost)}
                  </Typography>
                </Box>

                {/* Free Shipping Message */}
                {shippingCost > 0 && (
                  <Box
                    sx={{
                      bgcolor: 'info.lighter',
                      p: 2,
                      borderRadius: 1,
                      mb: 2,
                    }}
                  >
                    <Typography variant="body2" color="info.main">
                      Agrega {formatCurrency(50000 - total)} mas para envio gratis
                    </Typography>
                  </Box>
                )}

                <Divider sx={{ my: 2 }} />

                {/* Total */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    mb: 3,
                  }}
                >
                  <Typography variant="h6" fontWeight={700}>
                    Total
                  </Typography>
                  <Typography variant="h5" fontWeight={700} color="primary">
                    {formatCurrency(finalTotal)}
                  </Typography>
                </Box>

                {/* Checkout Button */}
                <Button
                  fullWidth
                  variant="contained"
                  color="secondary"
                  size="large"
                  endIcon={<ArrowForward />}
                  onClick={handleCheckout}
                  sx={{
                    py: 1.5,
                    fontWeight: 700,
                    fontSize: '1.1rem',
                  }}
                >
                  Finalizar Compra
                </Button>

                {/* Security Info */}
                <Box sx={{ mt: 3, textAlign: 'center' }}>
                  <Typography variant="caption" color="text.secondary">
                    Compra segura y protegida
                  </Typography>
                </Box>
              </Paper>
            </Box>
          </Box>
        )}
      </Container>

      <Footer />
      <CartDrawer open={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />
    </Box>
  );
}
