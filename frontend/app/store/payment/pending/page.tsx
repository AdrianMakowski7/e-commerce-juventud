'use client';

import React, { useEffect, useState, Suspense } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  Alert,
  CircularProgress,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  HourglassEmpty,
  Refresh,
  Receipt,
  ArrowForward,
  CheckCircle,
  Info,
} from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { useRouter, useSearchParams } from 'next/navigation';
import { useOrdersStore } from '@/lib/stores/ordersStore';
import { useSnackbar } from 'notistack';

function PaymentPendingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { selectedOrder, fetchOrderById, isLoading } = useOrdersStore();
  const { enqueueSnackbar } = useSnackbar();
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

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

  // Auto-refresh every 10 seconds if enabled
  useEffect(() => {
    if (!autoRefresh || !orderId) return;

    const interval = setInterval(() => {
      if (selectedOrder?.paymentStatus === 'PENDING') {
        setRefreshing(true);
        fetchOrderById(orderId)
          .then(() => {
            setRefreshing(false);
          })
          .catch((error) => {
            console.error('Error refreshing order:', error);
            setRefreshing(false);
          });
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [autoRefresh, orderId, selectedOrder?.paymentStatus]);

  // Redirect to success page if payment is approved
  useEffect(() => {
    if (selectedOrder?.paymentStatus === 'PAID') {
      router.push(`/store/payment/success?orderId=${orderId}`);
    }
  }, [selectedOrder?.paymentStatus, orderId]);

  const handleManualRefresh = async () => {
    if (!orderId) return;
    setRefreshing(true);
    try {
      await fetchOrderById(orderId);
      enqueueSnackbar('Estado actualizado', { variant: 'info' });
    } catch (error) {
      enqueueSnackbar('Error al actualizar el estado', { variant: 'error' });
    } finally {
      setRefreshing(false);
    }
  };

  const handleCheckStatus = () => {
    if (selectedOrder) {
      router.push(`/profile/orders/${selectedOrder.id}`);
    }
  };

  if (isLoading && !selectedOrder) {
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
        {/* Pending Icon & Message */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 120,
              height: 120,
              borderRadius: '50%',
              bgcolor: 'warning.lighter',
              mb: 3,
              position: 'relative',
            }}
          >
            <HourglassEmpty
              sx={{
                fontSize: 80,
                color: 'warning.main',
              }}
            />
            {refreshing && (
              <CircularProgress
                size={100}
                sx={{
                  position: 'absolute',
                  top: 10,
                  left: 10,
                  color: 'warning.light',
                }}
              />
            )}
          </Box>

          <Typography variant="h3" fontWeight={700} gutterBottom color="warning.main">
            Pago Pendiente
          </Typography>

          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
            Tu pago esta siendo procesado
          </Typography>

          <Alert severity="info" sx={{ maxWidth: 600, mx: 'auto', mb: 3 }}>
            El pago esta siendo verificado. Esto puede tomar algunos minutos.
          </Alert>
        </Box>

        {/* Order Information */}
        {selectedOrder && (
          <Paper sx={{ p: 4, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Receipt />
              <Typography variant="h5" fontWeight={700}>
                Informacion del Pedido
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
                  Cliente
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  {selectedOrder.customerName}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Typography variant="body1" color="text.secondary">
                  Email
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  {selectedOrder.customerEmail}
                </Typography>
              </Box>
            </Box>

            {/* Auto-refresh toggle */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mt: 3,
                p: 2,
                bgcolor: 'grey.50',
                borderRadius: 1,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Info fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  Actualizacion automatica cada 10 segundos
                </Typography>
              </Box>
              <FormControlLabel
                control={
                  <Switch
                    checked={autoRefresh}
                    onChange={(e) => setAutoRefresh(e.target.checked)}
                    color="primary"
                  />
                }
                label=""
                sx={{ m: 0 }}
              />
            </Box>
          </Paper>
        )}

        {/* What's Next */}
        <Paper sx={{ p: 4, mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Info />
            <Typography variant="h5" fontWeight={700}>
              Que sigue?
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  bgcolor: 'primary.main',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                1
              </Box>
              <Box>
                <Typography variant="body1" fontWeight={600} gutterBottom>
                  Verificacion del Pago
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Estamos verificando tu pago con el procesador. Este proceso puede demorar algunos
                  minutos.
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  bgcolor: 'grey.300',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                2
              </Box>
              <Box>
                <Typography variant="body1" fontWeight={600} gutterBottom>
                  Confirmacion
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Una vez confirmado el pago, recibiras un email con los detalles de tu pedido.
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  bgcolor: 'grey.300',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                3
              </Box>
              <Box>
                <Typography variant="body1" fontWeight={600} gutterBottom>
                  Preparacion y Envio
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Comenzaremos a preparar tu pedido para el envio.
                </Typography>
              </Box>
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
            mb: 4,
          }}
        >
          <Button
            variant="contained"
            size="large"
            onClick={handleManualRefresh}
            startIcon={refreshing ? <CircularProgress size={20} /> : <Refresh />}
            disabled={refreshing}
          >
            {refreshing ? 'Actualizando...' : 'Actualizar Estado'}
          </Button>

          {selectedOrder && (
            <Button
              variant="outlined"
              size="large"
              onClick={handleCheckStatus}
              startIcon={<Receipt />}
            >
              Ver Detalles del Pedido
            </Button>
          )}
        </Box>

        {/* Additional Information */}
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary" paragraph>
            Te enviaremos un email a <strong>{selectedOrder?.customerEmail}</strong> cuando se
            confirme el pago.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Si tienes alguna pregunta, contactanos a{' '}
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

export default function PaymentPendingPage() {
  return (
    <Suspense fallback={
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
      </Box>
    }>
      <PaymentPendingContent />
    </Suspense>
  );
}
