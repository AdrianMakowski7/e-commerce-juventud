'use client';

import React, { useEffect, useState, Suspense } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  CircularProgress,
} from '@mui/material';
import {
  ErrorOutline,
  ShoppingCart,
  CreditCard,
  HelpOutline,
  ArrowBack,
  Email,
  Phone,
} from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { useRouter, useSearchParams } from 'next/navigation';

function PaymentFailureContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  const paymentId = searchParams.get('payment_id');
  const status = searchParams.get('status');
  const statusDetail = searchParams.get('status_detail');

  const getErrorMessage = () => {
    if (statusDetail) {
      switch (statusDetail) {
        case 'cc_rejected_bad_filled_card_number':
          return 'Numero de tarjeta invalido';
        case 'cc_rejected_bad_filled_date':
          return 'Fecha de vencimiento invalida';
        case 'cc_rejected_bad_filled_security_code':
          return 'Codigo de seguridad invalido';
        case 'cc_rejected_insufficient_amount':
          return 'Fondos insuficientes';
        case 'cc_rejected_call_for_authorize':
          return 'Debes autorizar el pago con tu banco';
        case 'cc_rejected_card_disabled':
          return 'Tarjeta deshabilitada';
        case 'cc_rejected_max_attempts':
          return 'Se alcanzo el maximo de intentos';
        default:
          return 'El pago no pudo ser procesado';
      }
    }
    return 'El pago no pudo ser procesado';
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar onCartOpen={() => setCartDrawerOpen(true)} />

      <Container maxWidth="md" sx={{ py: 6, flexGrow: 1 }}>
        {/* Error Icon & Message */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 120,
              height: 120,
              borderRadius: '50%',
              bgcolor: 'error.lighter',
              mb: 3,
            }}
          >
            <ErrorOutline
              sx={{
                fontSize: 80,
                color: 'error.main',
              }}
            />
          </Box>

          <Typography variant="h3" fontWeight={700} gutterBottom color="error.main">
            Pago Fallido
          </Typography>

          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
            {getErrorMessage()}
          </Typography>

          <Alert severity="error" sx={{ maxWidth: 600, mx: 'auto', mb: 3 }}>
            Tu pedido no ha sido procesado. No se ha realizado ningun cargo a tu cuenta.
          </Alert>
        </Box>

        {/* What happened */}
        <Paper sx={{ p: 4, mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <HelpOutline />
            <Typography variant="h5" fontWeight={700}>
              Que sucedio?
            </Typography>
          </Box>

          <Typography variant="body1" color="text.secondary" paragraph>
            El pago no pudo ser procesado exitosamente. Esto puede ocurrir por varias razones:
          </Typography>

          <List>
            <ListItem>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: 'text.secondary',
                  }}
                />
              </ListItemIcon>
              <ListItemText
                primary="Datos de la tarjeta incorrectos o incompletos"
                primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
              />
            </ListItem>
            <ListItem>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: 'text.secondary',
                  }}
                />
              </ListItemIcon>
              <ListItemText
                primary="Fondos insuficientes en la cuenta"
                primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
              />
            </ListItem>
            <ListItem>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: 'text.secondary',
                  }}
                />
              </ListItemIcon>
              <ListItemText
                primary="Limite de credito excedido"
                primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
              />
            </ListItem>
            <ListItem>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: 'text.secondary',
                  }}
                />
              </ListItemIcon>
              <ListItemText
                primary="Tarjeta vencida o deshabilitada"
                primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
              />
            </ListItem>
            <ListItem>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: 'text.secondary',
                  }}
                />
              </ListItemIcon>
              <ListItemText
                primary="Problemas de conexion durante el proceso"
                primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
              />
            </ListItem>
          </List>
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
            onClick={() => router.push('/store/checkout')}
            startIcon={<CreditCard />}
            color="primary"
          >
            Reintentar Pago
          </Button>

          <Button
            variant="outlined"
            size="large"
            onClick={() => router.push('/store/cart')}
            startIcon={<ArrowBack />}
          >
            Volver al Carrito
          </Button>
        </Box>

        {/* Support Information */}
        <Paper sx={{ p: 4, bgcolor: 'grey.50' }}>
          <Typography variant="h6" fontWeight={700} gutterBottom>
            Necesitas Ayuda?
          </Typography>

          <Typography variant="body1" color="text.secondary" paragraph>
            Si continuas teniendo problemas con el pago, nuestro equipo de soporte esta disponible
            para ayudarte.
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Email color="primary" />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Email
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  <a
                    href="mailto:support@footballstore.com"
                    style={{ color: 'inherit', textDecoration: 'none' }}
                  >
                    support@footballstore.com
                  </a>
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Phone color="primary" />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Telefono
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  <a
                    href="tel:+541112345678"
                    style={{ color: 'inherit', textDecoration: 'none' }}
                  >
                    +54 11 1234-5678
                  </a>
                </Typography>
              </Box>
            </Box>
          </Box>

          {paymentId && (
            <Box sx={{ mt: 3, p: 2, bgcolor: 'background.paper', borderRadius: 1 }}>
              <Typography variant="caption" color="text.secondary">
                ID de Transaccion: {paymentId}
              </Typography>
            </Box>
          )}
        </Paper>

        {/* Additional Information */}
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Tu carrito permanece guardado. Puedes intentar realizar el pago nuevamente cuando
            estes listo.
          </Typography>
        </Box>
      </Container>

      <Footer />
      <CartDrawer open={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />
    </Box>
  );
}

export default function PaymentFailurePage() {
  return (
    <Suspense fallback={
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
      </Box>
    }>
      <PaymentFailureContent />
    </Suspense>
  );
}
