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
  Chip,
  CircularProgress,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Breadcrumbs,
  Link,
  Avatar,
  Tooltip,
} from '@mui/material';
import {
  Visibility,
  Search,
  ShoppingBag,
  ArrowForward,
  NavigateNext,
  FilterList,
  GetApp,
} from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { useAuthStore } from '@/lib/stores/authStore';
import { useOrdersStore } from '@/lib/stores/ordersStore';
import { useRouter } from 'next/navigation';
import { formatCurrency, formatDate } from '@/lib/utils/formatters';
import { OrderStatus, PaymentStatus } from '@/interfaces';

export default function OrderHistoryPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { orders, fetchOrders, isLoading } = useOrdersStore();
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<string>('date-desc');

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    fetchOrders();
  }, [isAuthenticated]);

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

  // Filter and sort orders
  const filteredOrders = orders
    .filter((order) => {
      // Filter by status
      if (statusFilter !== 'ALL' && order.status !== statusFilter) {
        return false;
      }

      // Filter by search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          order.orderNumber.toLowerCase().includes(query) ||
          order.customerName.toLowerCase().includes(query) ||
          order.customerEmail.toLowerCase().includes(query)
        );
      }

      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date-desc':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'date-asc':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'total-desc':
          return b.total - a.total;
        case 'total-asc':
          return a.total - b.total;
        default:
          return 0;
      }
    });

  if (!isAuthenticated) {
    return null;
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
          <Link href="/profile" underline="hover" color="inherit">
            Mi Perfil
          </Link>
          <Typography color="text.primary">Mis Pedidos</Typography>
        </Breadcrumbs>

        {/* Page Header */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <ShoppingBag sx={{ fontSize: 40 }} />
            <Box>
              <Typography variant="h4" fontWeight={700}>
                Mis Pedidos
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Historial completo de tus pedidos
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Filters */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <FilterList />
            <Typography variant="h6" fontWeight={700}>
              Filtros
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              gap: 2,
              flexDirection: { xs: 'column', md: 'row' },
            }}
          >
            <TextField
              placeholder="Buscar por numero, nombre o email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
              sx={{ flexGrow: 1 }}
            />

            <FormControl sx={{ minWidth: 200 }}>
              <InputLabel>Estado</InputLabel>
              <Select
                value={statusFilter}
                label="Estado"
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <MenuItem value="ALL">Todos</MenuItem>
                <MenuItem value="PENDING">Pendiente</MenuItem>
                <MenuItem value="PROCESSING">Procesando</MenuItem>
                <MenuItem value="SHIPPED">Enviado</MenuItem>
                <MenuItem value="DELIVERED">Entregado</MenuItem>
                <MenuItem value="CANCELLED">Cancelado</MenuItem>
                <MenuItem value="REFUNDED">Reembolsado</MenuItem>
              </Select>
            </FormControl>

            <FormControl sx={{ minWidth: 200 }}>
              <InputLabel>Ordenar por</InputLabel>
              <Select value={sortBy} label="Ordenar por" onChange={(e) => setSortBy(e.target.value)}>
                <MenuItem value="date-desc">Fecha (mas reciente)</MenuItem>
                <MenuItem value="date-asc">Fecha (mas antiguo)</MenuItem>
                <MenuItem value="total-desc">Total (mayor)</MenuItem>
                <MenuItem value="total-asc">Total (menor)</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Paper>

        {/* Orders List */}
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress size={60} />
          </Box>
        ) : filteredOrders.length === 0 ? (
          <Paper sx={{ p: 8, textAlign: 'center' }}>
            <ShoppingBag sx={{ fontSize: 100, color: 'grey.300', mb: 3 }} />
            <Typography variant="h5" gutterBottom>
              {searchQuery || statusFilter !== 'ALL'
                ? 'No se encontraron pedidos'
                : 'No tienes pedidos aun'}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              {searchQuery || statusFilter !== 'ALL'
                ? 'Intenta ajustar tus filtros de busqueda'
                : 'Comienza a comprar y tus pedidos apareceran aqui'}
            </Typography>
            {!searchQuery && statusFilter === 'ALL' && (
              <Button
                variant="contained"
                size="large"
                onClick={() => router.push('/store')}
                endIcon={<ArrowForward />}
              >
                Ir a la Tienda
              </Button>
            )}
          </Paper>
        ) : (
          <Paper>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: 'grey.50' }}>
                    <TableCell>Pedido</TableCell>
                    <TableCell>Fecha</TableCell>
                    <TableCell>Productos</TableCell>
                    <TableCell>Total</TableCell>
                    <TableCell>Estado del Pedido</TableCell>
                    <TableCell>Estado del Pago</TableCell>
                    <TableCell align="center">Acciones</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id} hover>
                      <TableCell>
                        <Typography variant="body2" fontWeight={700}>
                          #{order.orderNumber}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {order.customerName}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Typography variant="body2">
                          {formatDate(order.createdAt)}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Avatar
                            variant="rounded"
                            src={
                              order.items[0]?.productImage ||
                              'https://placehold.co/40x40/000000/FFD700?text=P'
                            }
                            sx={{ width: 40, height: 40 }}
                          />
                          <Box>
                            <Typography variant="body2" fontWeight={600}>
                              {order.items.length}{' '}
                              {order.items.length === 1 ? 'producto' : 'productos'}
                            </Typography>
                            {order.items.length > 1 && (
                              <Typography variant="caption" color="text.secondary">
                                +{order.items.length - 1} mas
                              </Typography>
                            )}
                          </Box>
                        </Box>
                      </TableCell>

                      <TableCell>
                        <Typography variant="body1" fontWeight={700}>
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

                      <TableCell>
                        <Chip
                          label={order.paymentStatus}
                          color={getPaymentStatusColor(order.paymentStatus)}
                          size="small"
                        />
                      </TableCell>

                      <TableCell align="center">
                        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                          <Tooltip title="Ver detalles">
                            <IconButton
                              size="small"
                              onClick={() => router.push(`/profile/orders/${order.id}`)}
                            >
                              <Visibility fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Summary */}
            <Box
              sx={{
                p: 2,
                borderTop: 1,
                borderColor: 'divider',
                bgcolor: 'grey.50',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Mostrando {filteredOrders.length} de {orders.length} pedidos
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                Total gastado:{' '}
                {formatCurrency(filteredOrders.reduce((sum, order) => sum + order.total, 0))}
              </Typography>
            </Box>
          </Paper>
        )}
      </Container>

      <Footer />
      <CartDrawer open={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />
    </Box>
  );
}
