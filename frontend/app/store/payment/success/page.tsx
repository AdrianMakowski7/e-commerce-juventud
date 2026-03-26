'use client';

import React, { useEffect, useState, Suspense } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  Divider,
  CircularProgress,
  List,
  ListItem,
  Avatar,
  Alert,
  Chip,
} from '@mui/material';
import {
  CheckCircle,
  ShoppingBag,
  LocalShipping,
  Receipt,
  ArrowForward,
} from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { useRouter, useSearchParams } from 'next/navigation';
import { useOrdersStore } from '@/lib/stores/ordersStore';
import { formatCurrency, formatDateTime } from '@/lib/utils/formatters';
import { useSnackbar } from 'notistack';

function PaymentSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { selectedOrder, fetchOrderById, isLoading } = useOrdersStore();
  const { enqueueSnackbar } = useSnackbar();
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  const orderId = searchParams.get('orderId') || searchParams.get('external_reference');

  useEffect(() => {
    if (orderId) {
      fetchOrderById(orderId).catch((error) => {
        enqueueSnackbar('Error al cargar el pedido', { variant: 'error' });
        console.error('Error fetching order:', error);
      });
    } else {
      enqueueSnackbar('No se encontro el ID del pedido', { variant: 'error' });
    }
  }, [orderId]);

  if (isLoading || !selectedOrder) {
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

      <Container maxWidth="md" sx={{ py: 6, flexGrow: 1 }}>
        {/* Success Icon & Message */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 120,
              height: 120,
              borderRadius: '50%',
              bgcolor: 'success.lighter',
              mb: 3,
            }}
          >
            <CheckCircle
              sx={{
                fontSize: 80,
                color: 'success.main',
              }}
            />
          </Box>

          <Typography variant="h3" fontWeight={700} gutterBottom color="success.main">
            Pago Exitoso
          </Typography>

          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
            Tu pedido ha sido confirmado
          </Typography>

          <Alert severity="success" sx={{ maxWidth: 600, mx: 'auto', mb: 3 }}>
            Recibiras un email de confirmacion con los detalles de tu pedido.
          </Alert>
        </Box>

        {/* Order Details */}
        <Paper sx={{ p: 4, mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Receipt />
            <Typography variant="h5" fontWeight={700}>
              Detalles del Pedido
            </Typography>
          </Box>

          <Box sx={{ mb: 3 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 2,
              }}
            >
              <Typography variant="body1" color="text.secondary">
                Numero de Pedido
              </Typography>
              <Typography variant="h6" fontWeight={700}>
                #{selectedOrder.orderNumber}
              </Typography>
            </Box>

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 2,
              }}
            >
              <Typography variant="body1" color="text.secondary">
                Fecha
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                {formatDateTime(selectedOrder.createdAt)}
              </Typography>
            </Box>

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 2,
              }}
            >
              <Typography variant="body1" color="text.secondary">
                Estado del Pedido
              </Typography>
              <Chip
                label={selectedOrder.status}
                color={selectedOrder.status === 'PENDING' ? 'warning' : 'success'}
                size="small"
              />
            </Box>

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Typography variant="body1" color="text.secondary">
                Estado del Pago
              </Typography>
              <Chip
                label={selectedOrder.paymentStatus}
                color={selectedOrder.paymentStatus === 'PAID' ? 'success' : 'warning'}
                size="small"
              />
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Shipping Address */}
          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <LocalShipping />
              <Typography variant="h6" fontWeight={700}>
                Direccion de Envio
              </Typography>
            </Box>
            <Typography variant="body1">
              {selectedOrder.customerName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {selectedOrder.shippingAddress.street}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state}{' '}
              {selectedOrder.shippingAddress.zipCode}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {selectedOrder.shippingAddress.country}
            </Typography>
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Order Items */}
          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <ShoppingBag />
              <Typography variant="h6" fontWeight={700}>
                Productos ({selectedOrder.items.length})
              </Typography>
            </Box>

            <List sx={{ mb: 2 }}>
              {selectedOrder.items.map((item) => (
                <ListItem
                  key={item.id}
                  sx={{
                    px: 0,
                    py: 2,
                    alignItems: 'flex-start',
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    '&:last-child': { borderBottom: 'none' },
                  }}
                >
                  <Avatar
                    variant="rounded"
                    src={
                      item.productImage ||
                      `https://placehold.co/80x80/000000/FFD700?text=Product`
                    }
                    alt={item.productName}
                    sx={{ width: 80, height: 80, mr: 2 }}
                  />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="body1" fontWeight={600}>
                      {item.productName}
                    </Typography>
                    {item.variantName && (
                      <Typography variant="body2" color="text.secondary">
                        {item.variantName}
                      </Typography>
                    )}
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mt: 1,
                      }}
                    >
                      <Typography variant="body2" color="text.secondary">
                        Cantidad: {item.quantity}
                      </Typography>
                      <Typography variant="body1" fontWeight={700}>
                        {formatCurrency(item.subtotal)}
                      </Typography>
                    </Box>
                  </Box>
                </ListItem>
              ))}
            </List>
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Order Summary */}
          <Box>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Resumen del Pedido
            </Typography>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body1">Subtotal</Typography>
              <Typography variant="body1" fontWeight={600}>
                {formatCurrency(selectedOrder.subtotal)}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body1">Envio</Typography>
              <Typography variant="body1" fontWeight={600}>
                {selectedOrder.shippingCost === 0
                  ? 'GRATIS'
                  : formatCurrency(selectedOrder.shippingCost)}
              </Typography>
            </Box>

            {selectedOrder.tax > 0 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body1">Impuestos</Typography>
                <Typography variant="body1" fontWeight={600}>
                  {formatCurrency(selectedOrder.tax)}
                </Typography>
              </Box>
            )}

            {selectedOrder.discount > 0 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body1" color="success.main">
                  Descuento
                </Typography>
                <Typography variant="body1" fontWeight={600} color="success.main">
                  -{formatCurrency(selectedOrder.discount)}
                </Typography>
              </Box>
            )}

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h6" fontWeight={700}>
                Total
              </Typography>
              <Typography variant="h5" fontWeight={700} color="primary">
                {formatCurrency(selectedOrder.total)}
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Action Buttons */}
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'center',
          }}
        >
          <Button
            variant="contained"
            size="large"
            onClick={() => router.push(`/profile/orders/${selectedOrder.id}`)}
            startIcon={<Receipt />}
          >
            Ver Detalles Completos
          </Button>

          <Button
            variant="outlined"
            size="large"
            onClick={() => router.push('/store')}
            endIcon={<ArrowForward />}
          >
            Seguir Comprando
          </Button>
        </Box>

        {/* Additional Info */}
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Si tienes alguna pregunta sobre tu pedido, contactanos a{' '}
            <a href="mailto:support@footballstore.com" style={{ color: 'inherit' }}>
              support@footballstore.com
            </a>
          </Typography>
        </Box>
      </Container>

      <Footer />
      <CartDrawer open={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />
    </Box>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
      </Box>
    }>
      <PaymentSuccessContent />
    </Suspense>
  );
}
