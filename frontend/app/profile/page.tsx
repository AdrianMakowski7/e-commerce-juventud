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
  Avatar,
  Divider,
  CircularProgress,
  Alert,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
} from '@mui/material';
import {
  Person,
  Email,
  Lock,
  Save,
  PhotoCamera,
  ShoppingBag,
  Visibility,
  ArrowForward,
} from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { useAuthStore } from '@/lib/stores/authStore';
import { useOrdersStore } from '@/lib/stores/ordersStore';
import { useRouter } from 'next/navigation';
import { useSnackbar } from 'notistack';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import api from '@/lib/config/axios';
import { formatCurrency, formatDate } from '@/lib/utils/formatters';
import { OrderStatus, PaymentStatus } from '@/interfaces';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`profile-tabpanel-${index}`}
      aria-labelledby={`profile-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const profileSchema = Yup.object().shape({
  name: Yup.string().required('El nombre es requerido'),
  email: Yup.string().email('Email invalido').required('El email es requerido'),
});

const passwordSchema = Yup.object().shape({
  currentPassword: Yup.string().required('La contraseña actual es requerida'),
  newPassword: Yup.string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .required('La nueva contraseña es requerida'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword')], 'Las contraseñas deben coincidir')
    .required('Confirma tu nueva contraseña'),
});

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, updateUser, logout } = useAuthStore();
  const { orders, fetchOrders, isLoading: ordersLoading } = useOrdersStore();
  const { enqueueSnackbar } = useSnackbar();
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    fetchOrders();
  }, [isAuthenticated]);

  const handleProfileUpdate = async (values: any) => {
    setIsUpdating(true);
    try {
      const response = await api.patch('/auth/profile', {
        name: values.name,
        email: values.email,
      });
      updateUser(response.data);
      enqueueSnackbar('Perfil actualizado exitosamente', { variant: 'success' });
    } catch (error: any) {
      enqueueSnackbar(
        error.response?.data?.message || 'Error al actualizar perfil',
        { variant: 'error' }
      );
    } finally {
      setIsUpdating(false);
    }
  };

  const handlePasswordChange = async (values: any, { resetForm }: any) => {
    setIsUpdating(true);
    try {
      await api.patch('/auth/change-password', {
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });
      enqueueSnackbar('Contraseña actualizada exitosamente', { variant: 'success' });
      resetForm();
    } catch (error: any) {
      enqueueSnackbar(
        error.response?.data?.message || 'Error al cambiar contraseña',
        { variant: 'error' }
      );
    } finally {
      setIsUpdating(false);
    }
  };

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

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar onCartOpen={() => setCartDrawerOpen(true)} />

      <Container maxWidth="lg" sx={{ py: 4, flexGrow: 1 }}>
        {/* Page Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Mi Perfil
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Gestiona tu informacion personal y pedidos
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, textAlign: 'center' }}>
              <Box sx={{ position: 'relative', display: 'inline-block', mb: 2 }}>
                <Avatar
                  src={user.avatar}
                  alt={user.name}
                  sx={{
                    width: 120,
                    height: 120,
                    fontSize: '3rem',
                    bgcolor: 'primary.main',
                  }}
                >
                  {user.name.charAt(0).toUpperCase()}
                </Avatar>
                <IconButton
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    bgcolor: 'background.paper',
                    boxShadow: 2,
                    '&:hover': { bgcolor: 'background.paper' },
                  }}
                  size="small"
                >
                  <PhotoCamera fontSize="small" />
                </IconButton>
              </Box>

              <Typography variant="h6" fontWeight={700} gutterBottom>
                {user.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {user.email}
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ textAlign: 'left' }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Miembro desde
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  {formatDate(user.createdAt)}
                </Typography>
              </Box>
            </Paper>
          </Grid>

          {/* Main Content */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3 }}>
              <Tabs
                value={tabValue}
                onChange={(_, newValue) => setTabValue(newValue)}
                sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}
              >
                <Tab label="Informacion Personal" icon={<Person />} iconPosition="start" />
                <Tab label="Cambiar Contraseña" icon={<Lock />} iconPosition="start" />
                <Tab label="Mis Pedidos" icon={<ShoppingBag />} iconPosition="start" />
              </Tabs>

              {/* Personal Information Tab */}
              <TabPanel value={tabValue} index={0}>
                <Formik
                  initialValues={{
                    name: user.name || '',
                    email: user.email || '',
                  }}
                  validationSchema={profileSchema}
                  onSubmit={handleProfileUpdate}
                >
                  {({ values, errors, touched, handleChange, handleBlur }) => (
                    <Form>
                      <Grid container spacing={3}>
                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            label="Nombre Completo"
                            name="name"
                            value={values.name}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.name && Boolean(errors.name)}
                            helperText={touched.name && errors.name}
                            InputProps={{
                              startAdornment: <Person sx={{ mr: 1, color: 'action.active' }} />,
                            }}
                          />
                        </Grid>

                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            label="Email"
                            name="email"
                            type="email"
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.email && Boolean(errors.email)}
                            helperText={touched.email && errors.email}
                            InputProps={{
                              startAdornment: <Email sx={{ mr: 1, color: 'action.active' }} />,
                            }}
                          />
                        </Grid>

                        <Grid item xs={12}>
                          <Button
                            variant="contained"
                            size="large"
                            type="submit"
                            startIcon={isUpdating ? <CircularProgress size={20} /> : <Save />}
                            disabled={isUpdating}
                          >
                            {isUpdating ? 'Guardando...' : 'Guardar Cambios'}
                          </Button>
                        </Grid>
                      </Grid>
                    </Form>
                  )}
                </Formik>
              </TabPanel>

              {/* Change Password Tab */}
              <TabPanel value={tabValue} index={1}>
                <Formik
                  initialValues={{
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: '',
                  }}
                  validationSchema={passwordSchema}
                  onSubmit={handlePasswordChange}
                >
                  {({ values, errors, touched, handleChange, handleBlur }) => (
                    <Form>
                      <Grid container spacing={3}>
                        <Grid item xs={12}>
                          <Alert severity="info" sx={{ mb: 2 }}>
                            La contraseña debe tener al menos 6 caracteres
                          </Alert>
                        </Grid>

                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            label="Contraseña Actual"
                            name="currentPassword"
                            type="password"
                            value={values.currentPassword}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.currentPassword && Boolean(errors.currentPassword)}
                            helperText={touched.currentPassword && errors.currentPassword}
                            InputProps={{
                              startAdornment: <Lock sx={{ mr: 1, color: 'action.active' }} />,
                            }}
                          />
                        </Grid>

                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            label="Nueva Contraseña"
                            name="newPassword"
                            type="password"
                            value={values.newPassword}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.newPassword && Boolean(errors.newPassword)}
                            helperText={touched.newPassword && errors.newPassword}
                            InputProps={{
                              startAdornment: <Lock sx={{ mr: 1, color: 'action.active' }} />,
                            }}
                          />
                        </Grid>

                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            label="Confirmar Nueva Contraseña"
                            name="confirmPassword"
                            type="password"
                            value={values.confirmPassword}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.confirmPassword && Boolean(errors.confirmPassword)}
                            helperText={touched.confirmPassword && errors.confirmPassword}
                            InputProps={{
                              startAdornment: <Lock sx={{ mr: 1, color: 'action.active' }} />,
                            }}
                          />
                        </Grid>

                        <Grid item xs={12}>
                          <Button
                            variant="contained"
                            size="large"
                            type="submit"
                            startIcon={isUpdating ? <CircularProgress size={20} /> : <Save />}
                            disabled={isUpdating}
                          >
                            {isUpdating ? 'Actualizando...' : 'Cambiar Contraseña'}
                          </Button>
                        </Grid>
                      </Grid>
                    </Form>
                  )}
                </Formik>
              </TabPanel>

              {/* Orders Tab */}
              <TabPanel value={tabValue} index={2}>
                {ordersLoading ? (
                  <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                    <CircularProgress />
                  </Box>
                ) : orders.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 6 }}>
                    <ShoppingBag sx={{ fontSize: 80, color: 'grey.300', mb: 2 }} />
                    <Typography variant="h6" gutterBottom>
                      No tienes pedidos aun
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      Comienza a comprar y tus pedidos apareceran aqui
                    </Typography>
                    <Button
                      variant="contained"
                      onClick={() => router.push('/store')}
                      endIcon={<ArrowForward />}
                    >
                      Ir a la Tienda
                    </Button>
                  </Box>
                ) : (
                  <>
                    <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body1" color="text.secondary">
                        Total de pedidos: {orders.length}
                      </Typography>
                      <Button
                        variant="outlined"
                        onClick={() => router.push('/profile/orders')}
                        endIcon={<ArrowForward />}
                      >
                        Ver Todos
                      </Button>
                    </Box>
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow sx={{ bgcolor: 'grey.50' }}>
                            <TableCell>Pedido</TableCell>
                            <TableCell>Fecha</TableCell>
                            <TableCell>Total</TableCell>
                            <TableCell>Estado</TableCell>
                            <TableCell align="center">Acciones</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {orders.slice(0, 5).map((order) => (
                            <TableRow key={order.id} hover>
                              <TableCell>
                                <Typography variant="body2" fontWeight={600}>
                                  #{order.orderNumber}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2">
                                  {formatDate(order.createdAt)}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2" fontWeight={600}>
                                  {formatCurrency(order.total)}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Chip
                                  label={order.status}
                                  color={getStatusColor(order.status)}
                                  size="small"
                                />
                              </TableCell>
                              <TableCell align="center">
                                <IconButton
                                  size="small"
                                  onClick={() => router.push(`/profile/orders/${order.id}`)}
                                >
                                  <Visibility fontSize="small" />
                                </IconButton>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </>
                )}
              </TabPanel>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <Footer />
      <CartDrawer open={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />
    </Box>
  );
}
