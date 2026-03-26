'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Divider,
  CircularProgress,
  Breadcrumbs,
  Link,
  Alert,
  Avatar,
  List,
  ListItem,
  Stepper,
  Step,
  StepLabel,
} from '@mui/material';
import {
  NavigateNext,
  ShoppingBag,
  Person,
  LocalShipping,
  Payment,
  CheckCircle,
} from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { useCartStore } from '@/lib/stores/cartStore';
import { useAuthStore } from '@/lib/stores/authStore';
import { formatCurrency } from '@/lib/utils/formatters';
import { useRouter } from 'next/navigation';
import { useSnackbar } from 'notistack';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import api from '@/lib/config/axios';

const checkoutSchema = Yup.object().shape({
  customerName: Yup.string().required('El nombre es requerido'),
  customerEmail: Yup.string()
    .email('Email invalido')
    .required('El email es requerido'),
  customerPhone: Yup.string().required('El telefono es requerido'),
  street: Yup.string().required('La calle es requerida'),
  city: Yup.string().required('La ciudad es requerida'),
  state: Yup.string().required('La provincia es requerida'),
  zipCode: Yup.string().required('El codigo postal es requerido'),
  country: Yup.string().required('El pais es requerido'),
});

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, isLoading: cartLoading, getTotal, fetchCart, clearCart } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();
  const { enqueueSnackbar } = useSnackbar();

  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const steps = ['Informacion de Contacto', 'Datos de Envio', 'Pago'];

  useEffect(() => {
    fetchCart();
  }, []);

  useEffect(() => {
    if (!cartLoading && (!cart || !cart.items || cart.items.length === 0)) {
      router.push('/store');
    }
  }, [cart, cartLoading]);

  const handleSubmit = async (values: any) => {
    setIsProcessing(true);

    try {
      // Create order
      const orderData = {
        customerName: values.customerName,
        customerEmail: values.customerEmail,
        customerPhone: values.customerPhone,
        shippingAddress: {
          street: values.street,
          city: values.city,
          state: values.state,
          zipCode: values.zipCode,
          country: values.country,
        },
      };

      const orderResponse = await api.post('/orders', orderData);
      const order = orderResponse.data;

      // Create MercadoPago preference
      const paymentResponse = await api.post('/payments/create-preference', {
        orderId: order.id,
      });

      const { initPoint } = paymentResponse.data;

      // Clear cart
      await clearCart();

      // Redirect to MercadoPago
      window.location.href = initPoint;
    } catch (error: any) {
      console.error('Checkout error:', error);
      enqueueSnackbar(
        error.response?.data?.message || 'Error al procesar el pago',
        { variant: 'error' }
      );
      setIsProcessing(false);
    }
  };

  const total = getTotal();
  const shippingCost = total >= 50000 ? 0 : 5000;
  const finalTotal = total + shippingCost;
  const itemsCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  if (cartLoading) {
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
          <Link href="/store/cart" underline="hover" color="inherit">
            Carrito
          </Link>
          <Typography color="text.primary">Checkout</Typography>
        </Breadcrumbs>

        {/* Page Title */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Finalizar Compra
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Completa tus datos para procesar el pedido
          </Typography>
        </Box>

        {/* Stepper */}
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Formik
          initialValues={{
            customerName: user?.name || '',
            customerEmail: user?.email || '',
            customerPhone: '',
            street: '',
            city: '',
            state: '',
            zipCode: '',
            country: 'Argentina',
          }}
          validationSchema={checkoutSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, values, handleChange, handleBlur }) => (
            <Form>
              <Grid container spacing={4}>
                {/* Form Section */}
                <Grid item xs={12} lg={8}>
                  <Paper sx={{ p: 4 }}>
                    {/* Contact Information */}
                    <Box sx={{ mb: 4 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                        <Person />
                        <Typography variant="h6" fontWeight={700}>
                          Informacion de Contacto
                        </Typography>
                      </Box>

                      <Grid container spacing={2}>
                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            label="Nombre Completo"
                            name="customerName"
                            value={values.customerName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.customerName && Boolean(errors.customerName)}
                            helperText={touched.customerName && errors.customerName}
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            label="Email"
                            name="customerEmail"
                            type="email"
                            value={values.customerEmail}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.customerEmail && Boolean(errors.customerEmail)}
                            helperText={touched.customerEmail && errors.customerEmail}
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            label="Telefono"
                            name="customerPhone"
                            value={values.customerPhone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.customerPhone && Boolean(errors.customerPhone)}
                            helperText={touched.customerPhone && errors.customerPhone}
                          />
                        </Grid>
                      </Grid>
                    </Box>

                    <Divider sx={{ my: 4 }} />

                    {/* Shipping Address */}
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                        <LocalShipping />
                        <Typography variant="h6" fontWeight={700}>
                          Direccion de Envio
                        </Typography>
                      </Box>

                      <Grid container spacing={2}>
                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            label="Calle y Numero"
                            name="street"
                            value={values.street}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.street && Boolean(errors.street)}
                            helperText={touched.street && errors.street}
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            label="Ciudad"
                            name="city"
                            value={values.city}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.city && Boolean(errors.city)}
                            helperText={touched.city && errors.city}
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            label="Provincia"
                            name="state"
                            value={values.state}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.state && Boolean(errors.state)}
                            helperText={touched.state && errors.state}
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            label="Codigo Postal"
                            name="zipCode"
                            value={values.zipCode}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.zipCode && Boolean(errors.zipCode)}
                            helperText={touched.zipCode && errors.zipCode}
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            label="Pais"
                            name="country"
                            value={values.country}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.country && Boolean(errors.country)}
                            helperText={touched.country && errors.country}
                          />
                        </Grid>
                      </Grid>
                    </Box>
                  </Paper>
                </Grid>

                {/* Order Summary */}
                <Grid item xs={12} lg={4}>
                  <Paper sx={{ p: 3, position: 'sticky', top: 100 }}>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      Resumen del Pedido
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    {/* Cart Items */}
                    <List sx={{ mb: 2 }}>
                      {cart?.items?.map((item) => (
                        <ListItem
                          key={item.id}
                          sx={{
                            px: 0,
                            py: 1.5,
                            alignItems: 'flex-start',
                          }}
                        >
                          <Avatar
                            variant="rounded"
                            src={
                              item.product.featuredImage ||
                              item.product.images?.[0]?.url ||
                              `https://placehold.co/60x60/000000/FFD700?text=Product`
                            }
                            alt={item.product.name}
                            sx={{ width: 60, height: 60, mr: 2 }}
                          />
                          <Box sx={{ flexGrow: 1 }}>
                            <Typography variant="body2" fontWeight={600}>
                              {item.product.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Cantidad: {item.quantity}
                            </Typography>
                            <Typography variant="body2" fontWeight={600} sx={{ mt: 0.5 }}>
                              {formatCurrency(item.priceSnapshot * item.quantity)}
                            </Typography>
                          </Box>
                        </ListItem>
                      ))}
                    </List>

                    <Divider sx={{ my: 2 }} />

                    {/* Subtotal */}
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        mb: 1,
                      }}
                    >
                      <Typography variant="body2">Subtotal</Typography>
                      <Typography variant="body2" fontWeight={600}>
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
                      <Typography variant="body2">Envio</Typography>
                      <Typography
                        variant="body2"
                        fontWeight={600}
                        color={shippingCost === 0 ? 'success.main' : 'inherit'}
                      >
                        {shippingCost === 0 ? 'GRATIS' : formatCurrency(shippingCost)}
                      </Typography>
                    </Box>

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
                      <Typography variant="h6" fontWeight={700} color="primary">
                        {formatCurrency(finalTotal)}
                      </Typography>
                    </Box>

                    {/* Payment Info */}
                    <Alert severity="info" sx={{ mb: 3 }}>
                      Seras redirigido a MercadoPago para completar el pago de forma segura.
                    </Alert>

                    {/* Submit Button */}
                    <Button
                      fullWidth
                      variant="contained"
                      color="secondary"
                      size="large"
                      type="submit"
                      disabled={isProcessing}
                      startIcon={
                        isProcessing ? (
                          <CircularProgress size={20} color="inherit" />
                        ) : (
                          <Payment />
                        )
                      }
                      sx={{
                        py: 1.5,
                        fontWeight: 700,
                        fontSize: '1.1rem',
                      }}
                    >
                      {isProcessing ? 'Procesando...' : 'Continuar al Pago'}
                    </Button>

                    {/* Back to Cart */}
                    <Button
                      fullWidth
                      variant="text"
                      onClick={() => router.push('/store/cart')}
                      sx={{ mt: 2 }}
                    >
                      Volver al Carrito
                    </Button>
                  </Paper>
                </Grid>
              </Grid>
            </Form>
          )}
        </Formik>
      </Container>

      <Footer />
      <CartDrawer open={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />
    </Box>
  );
}
