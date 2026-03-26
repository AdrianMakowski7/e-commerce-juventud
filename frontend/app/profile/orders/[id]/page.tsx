'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  Chip,
  Divider,
  CircularProgress,
  Breadcrumbs,
  Link,
  Avatar,
  List,
  ListItem,
  Button,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Alert,
} from '@mui/material';
import {
  NavigateNext,
  Receipt,
  LocalShipping,
  ShoppingBag,
  Payment as PaymentIcon,
  Person,
  Email,
  Phone,
  CheckCircle,
  HourglassEmpty,
  LocalShippingOutlined,
  Inventory,
  Cancel,
  ArrowBack,
} from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { useAuthStore } from '@/lib/stores/authStore';
import { useOrdersStore } from '@/lib/stores/ordersStore';
import { useRouter, useParams } from 'next/navigation';
import { formatCurrency, formatDateTime } from '@/lib/utils/formatters';
import { OrderStatus, PaymentStatus } from '@/interfaces';
import { useSnackbar } from 'notistack';

export default function OrderDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { isAuthenticated } = useAuthStore();
  const { selectedOrder, fetchOrderById, isLoading } = useOrdersStore();
  const { enqueueSnackbar } = useSnackbar();
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  const orderId = params.id as string;

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    if (orderId) {
      fetchOrderById(orderId).catch((error) => {
        enqueueSnackbar('Error al cargar el pedido', { variant: 'error' });
        console.error('Error fetching order:', error);
      });
    }
  }, [isAuthenticated, orderId]);

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING:
        return 'warning';
      case OrderStatus.PROCESSING:
        return 'info';
      case OrderStatus.SHIPPED:
        return 'primary';
      case OrderStatus.DELIVERED:
        return 'success';
      case OrderStatus.CANCELLED:
      case OrderStatus.REFUNDED:
        return 'error';
      default:
        return 'default';
    }
  };

  const getPaymentStatusColor = (status: PaymentStatus) => {
    switch (status) {
      case PaymentStatus.PAID:
        return 'success';
      case PaymentStatus.PENDING:
      case PaymentStatus.PROCESSING:
        return 'warning';
      case PaymentStatus.FAILED:
      case PaymentStatus.CANCELLED:
        return 'error';
      case PaymentStatus.REFUNDED:
        return 'info';
      default:
        return 'default';
    }
  };

  const getOrderTimeline = () => {
    if (!selectedOrder) return [];

    const timeline = [
      {
        label: 'Pedido Realizado',
        date: selectedOrder.createdAt,
        icon: <Receipt />,
        completed: true,
      },
      {
        label: 'Pago Confirmado',
        date: selectedOrder.paidAt,
        icon: <PaymentIcon />,
        completed: selectedOrder.paymentStatus === PaymentStatus.PAID,
      },
      {
        label: 'En Preparacion',
        date: null,
        icon: <Inventory />,
        completed:
          selectedOrder.status === OrderStatus.PROCESSING ||
          selectedOrder.status === OrderStatus.SHIPPED ||
          selectedOrder.status === OrderStatus.DELIVERED,
      },
      {
        label: 'Enviado',
        date: selectedOrder.shippedAt,
        icon: <LocalShippingOutlined />,
        completed:
          selectedOrder.status === OrderStatus.SHIPPED ||
          selectedOrder.status === OrderStatus.DELIVERED,
      },
      {
        label: 'Entregado',
        date: selectedOrder.deliveredAt,
        icon: <CheckCircle />,
        completed: selectedOrder.status === OrderStatus.DELIVERED,
      },
    ];

    // Handle cancelled orders
    if (selectedOrder.status === OrderStatus.CANCELLED) {
      return [
        ...timeline.slice(0, 2),
        {
          label: 'Cancelado',
          date: selectedOrder.cancelledAt,
          icon: <Cancel />,
          completed: true,
        },
      ];
    }

    return timeline;
  };

  const getActiveStep = () => {
    if (!selectedOrder) return 0;

    switch (selectedOrder.status) {
      case OrderStatus.PENDING:
        return 0;
      case OrderStatus.PROCESSING:
        return 2;
      case OrderStatus.SHIPPED:
        return 3;
      case OrderStatus.DELIVERED:
        return 4;
      case OrderStatus.CANCELLED:
        return 2;
      default:
        return 0;
    }
  };

  if (!isAuthenticated) {
    return null;
  }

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

  const timeline = getOrderTimeline();
  const activeStep = getActiveStep();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar onCartOpen={() => setCartDrawerOpen(true)} />

      <Container maxWidth="lg" sx={{ py: 4, flexGrow: 1 }}>
        {/* Breadcrumbs */}
        <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 3 }}>
          <Link href="/" underline="hover" color="inherit">
            Inicio
          </Link>
          <Link href="/profile" underline="hover" color="inherit">
            Mi Perfil
          </Link>
          <Link href="/profile/orders" underline="hover" color="inherit">
            Mis Pedidos
          </Link>
          <Typography color="text.primary">#{selectedOrder.orderNumber}</Typography>
        </Breadcrumbs>

        {/* Page Header */}
        <Box sx={{ mb: 4 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              mb: 2,
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 2,
            }}
          >
            <Box>
              <Typography variant="h4" fontWeight={700} gutterBottom>
                Pedido #{selectedOrder.orderNumber}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Realizado el {formatDateTime(selectedOrder.createdAt)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Chip
                label={selectedOrder.status}
                color={getStatusColor(selectedOrder.status)}
                size="medium"
              />
              <Chip
                label={selectedOrder.paymentStatus}
                color={getPaymentStatusColor(selectedOrder.paymentStatus)}
                size="medium"
              />
            </Box>
          </Box>
          <Button
            variant="outlined"
            startIcon={<ArrowBack />}
            onClick={() => router.push('/profile/orders')}
          >
            Volver a Mis Pedidos
          </Button>
        </Box>

        <Grid container spacing={3}>
          {/* Left Column */}
          <Grid item xs={12} lg={8}>
            {/* Order Timeline */}
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                Estado del Pedido
              </Typography>

              <Stepper activeStep={activeStep} orientation="vertical" sx={{ mt: 3 }}>
                {timeline.map((step, index) => (
                  <Step key={step.label} completed={step.completed}>
                    <StepLabel
                      StepIconComponent={() => (
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: '50%',
                            bgcolor: step.completed ? 'primary.main' : 'grey.300',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {step.icon}
                        </Box>
                      )}
                    >
                      <Typography variant="body1" fontWeight={600}>
                        {step.label}
                      </Typography>
                      {step.date && (
                        <Typography variant="caption" color="text.secondary">
                          {formatDateTime(step.date)}
                        </Typography>
                      )}
                    </StepLabel>
                    {index < timeline.length - 1 && <StepContent />}
                  </Step>
                ))}
              </Stepper>
            </Paper>

            {/* Order Items */}
            <Paper sx={{ p: 3, mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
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
                        `https://placehold.co/100x100/000000/FFD700?text=Product`
                      }
                      alt={item.productName}
                      sx={{
                        width: 100,
                        height: 100,
                        mr: 2,
                        cursor: 'pointer',
                      }}
                      onClick={() => router.push(`/store/${item.product?.slug}`)}
                    />
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography
                        variant="h6"
                        fontWeight={600}
                        sx={{
                          cursor: 'pointer',
                          '&:hover': { color: 'primary.main' },
                        }}
                        onClick={() => router.push(`/store/${item.product?.slug}`)}
                      >
                        {item.productName}
                      </Typography>
                      {item.variantName && (
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          {item.variantName}
                        </Typography>
                      )}
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          mt: 2,
                        }}
                      >
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            Cantidad: {item.quantity}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Precio unitario: {formatCurrency(item.unitPrice)}
                          </Typography>
                        </Box>
                        <Typography variant="h6" fontWeight={700} color="primary">
                          {formatCurrency(item.subtotal)}
                        </Typography>
                      </Box>
                    </Box>
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>

          {/* Right Column */}
          <Grid item xs={12} lg={4}>
            {/* Customer Information */}
            <Paper sx={{ p: 3, mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Person />
                <Typography variant="h6" fontWeight={700}>
                  Informacion del Cliente
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Person color="action" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Nombre
                    </Typography>
                    <Typography variant="body1" fontWeight={600}>
                      {selectedOrder.customerName}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Email color="action" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="body1" fontWeight={600}>
                      {selectedOrder.customerEmail}
                    </Typography>
                  </Box>
                </Box>

                {selectedOrder.customerPhone && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Phone color="action" />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Telefono
                      </Typography>
                      <Typography variant="body1" fontWeight={600}>
                        {selectedOrder.customerPhone}
                      </Typography>
                    </Box>
                  </Box>
                )}
              </Box>
            </Paper>

            {/* Shipping Address */}
            <Paper sx={{ p: 3, mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <LocalShipping />
                <Typography variant="h6" fontWeight={700}>
                  Direccion de Envio
                </Typography>
              </Box>

              <Typography variant="body1" gutterBottom>
                {selectedOrder.shippingAddress.street}
              </Typography>
              <Typography variant="body1" gutterBottom>
                {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state}
              </Typography>
              <Typography variant="body1" gutterBottom>
                CP {selectedOrder.shippingAddress.zipCode}
              </Typography>
              <Typography variant="body1">
                {selectedOrder.shippingAddress.country}
              </Typography>
            </Paper>

            {/* Order Summary */}
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                Resumen del Pedido
              </Typography>

              <Divider sx={{ my: 2 }} />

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

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6" fontWeight={700}>
                  Total
                </Typography>
                <Typography variant="h5" fontWeight={700} color="primary">
                  {formatCurrency(selectedOrder.total)}
                </Typography>
              </Box>

              {/* Payment Information */}
              {selectedOrder.payment && (
                <>
                  <Divider sx={{ my: 2 }} />
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Metodo de Pago
                    </Typography>
                    <Typography variant="body1" fontWeight={600}>
                      {selectedOrder.payment.provider}
                    </Typography>
                    {selectedOrder.payment.paymentMethod && (
                      <Typography variant="body2" color="text.secondary">
                        {selectedOrder.payment.paymentMethod}
                      </Typography>
                    )}
                  </Box>
                </>
              )}

              {/* Notes */}
              {selectedOrder.customerNotes && (
                <>
                  <Divider sx={{ my: 2 }} />
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Notas del Cliente
                    </Typography>
                    <Typography variant="body2">{selectedOrder.customerNotes}</Typography>
                  </Box>
                </>
              )}
            </Paper>

            {/* Support Information */}
            <Alert severity="info" sx={{ mt: 3 }}>
              <Typography variant="body2">
                Necesitas ayuda con tu pedido? Contactanos a{' '}
                <a href="mailto:support@footballstore.com" style={{ color: 'inherit' }}>
                  support@footballstore.com
                </a>
              </Typography>
            </Alert>
          </Grid>
        </Grid>
      </Container>

      <Footer />
      <CartDrawer open={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />
    </Box>
  );
}
