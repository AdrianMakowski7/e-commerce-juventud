'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  Divider,
  MenuItem,
  TextField,
  Tabs,
  Tab,
} from '@mui/material';
import { Visibility, LocalShipping, CheckCircle } from '@mui/icons-material';
import { useOrdersStore } from '@/lib/stores/ordersStore';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Order, OrderStatus, PaymentStatus } from '@/interfaces';
import { useSnackbar } from 'notistack';
import api from '@/lib/config/axios';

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
    case PaymentStatus.REFUNDED:
      return 'error';
    default:
      return 'default';
  }
};

export default function OrdersManagement() {
  const { orders, isLoading, fetchOrders } = useOrdersStore();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [updating, setUpdating] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedOrder(null);
  };

  const handleUpdateStatus = async (orderId: string, status: OrderStatus) => {
    setUpdating(true);
    try {
      await api.patch(`/orders/${orderId}`, { status });
      enqueueSnackbar('Estado de la orden actualizado', { variant: 'success' });
      fetchOrders();
      if (selectedOrder?.id === orderId) {
        const updatedOrder = { ...selectedOrder, status };
        setSelectedOrder(updatedOrder);
      }
    } catch (error: any) {
      enqueueSnackbar(
        error.response?.data?.message || 'Error al actualizar el estado',
        { variant: 'error' }
      );
    } finally {
      setUpdating(false);
    }
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filteredOrders = statusFilter === 'all'
    ? orders
    : orders.filter((order) => order.status === statusFilter);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Gestión de Órdenes
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {orders.length} órdenes en total
          </Typography>
        </Box>
      </Box>

      <Paper sx={{ mb: 3 }}>
        <Tabs
          value={statusFilter}
          onChange={(e, newValue) => {
            setStatusFilter(newValue);
            setPage(0);
          }}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="Todas" value="all" />
          <Tab label="Pendientes" value={OrderStatus.PENDING} />
          <Tab label="Procesando" value={OrderStatus.PROCESSING} />
          <Tab label="Enviadas" value={OrderStatus.SHIPPED} />
          <Tab label="Entregadas" value={OrderStatus.DELIVERED} />
          <Tab label="Canceladas" value={OrderStatus.CANCELLED} />
        </Tabs>
      </Paper>

      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Número de Orden</TableCell>
                <TableCell>Cliente</TableCell>
                <TableCell>Fecha</TableCell>
                <TableCell align="right">Total</TableCell>
                <TableCell>Estado Pago</TableCell>
                <TableCell>Estado Orden</TableCell>
                <TableCell>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    <CircularProgress sx={{ my: 3 }} />
                  </TableCell>
                </TableRow>
              ) : filteredOrders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    <Typography variant="body2" color="text.secondary" sx={{ py: 4 }}>
                      No se encontraron órdenes
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                filteredOrders
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((order) => (
                    <TableRow key={order.id} hover>
                      <TableCell>
                        <Typography variant="body2" fontWeight={600}>
                          #{order.orderNumber}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{order.customerName}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {order.customerEmail}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {format(new Date(order.createdAt), 'dd MMM yyyy', { locale: es })}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {format(new Date(order.createdAt), 'HH:mm')}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2" fontWeight={600}>
                          ${order.total.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={order.paymentStatus}
                          color={getPaymentStatusColor(order.paymentStatus)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={order.status}
                          color={getStatusColor(order.status)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => handleViewOrder(order)}
                        >
                          <Visibility fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredOrders.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>

      {/* Order Details Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        {selectedOrder && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6">Orden #{selectedOrder.orderNumber}</Typography>
                <Chip
                  label={selectedOrder.status}
                  color={getStatusColor(selectedOrder.status)}
                />
              </Box>
            </DialogTitle>
            <DialogContent>
              <Grid container spacing={3}>
                {/* Customer Information */}
                <Grid item xs={12} md={6}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                        Información del Cliente
                      </Typography>
                      <Typography variant="body1" fontWeight={600}>
                        {selectedOrder.customerName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {selectedOrder.customerEmail}
                      </Typography>
                      {selectedOrder.customerPhone && (
                        <Typography variant="body2" color="text.secondary">
                          {selectedOrder.customerPhone}
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                </Grid>

                {/* Shipping Address */}
                <Grid item xs={12} md={6}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                        Dirección de Envío
                      </Typography>
                      <Typography variant="body2">
                        {selectedOrder.shippingAddress.street}
                      </Typography>
                      <Typography variant="body2">
                        {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state}
                      </Typography>
                      <Typography variant="body2">
                        {selectedOrder.shippingAddress.zipCode}
                      </Typography>
                      <Typography variant="body2">
                        {selectedOrder.shippingAddress.country}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>

                {/* Order Items */}
                <Grid item xs={12}>
                  <Typography variant="subtitle2" gutterBottom>
                    Productos
                  </Typography>
                  <TableContainer component={Paper} variant="outlined">
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Producto</TableCell>
                          <TableCell align="center">Cantidad</TableCell>
                          <TableCell align="right">Precio Unit.</TableCell>
                          <TableCell align="right">Subtotal</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {selectedOrder.items.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                {item.productImage && (
                                  <Box
                                    component="img"
                                    src={item.productImage}
                                    alt={item.productName}
                                    sx={{
                                      width: 40,
                                      height: 40,
                                      objectFit: 'cover',
                                      borderRadius: 1,
                                    }}
                                  />
                                )}
                                <Box>
                                  <Typography variant="body2" fontWeight={600}>
                                    {item.productName}
                                  </Typography>
                                  {item.variantName && (
                                    <Typography variant="caption" color="text.secondary">
                                      {item.variantName}
                                    </Typography>
                                  )}
                                </Box>
                              </Box>
                            </TableCell>
                            <TableCell align="center">{item.quantity}</TableCell>
                            <TableCell align="right">
                              ${item.unitPrice.toLocaleString('es-AR')}
                            </TableCell>
                            <TableCell align="right">
                              ${item.subtotal.toLocaleString('es-AR')}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>

                {/* Order Summary */}
                <Grid item xs={12}>
                  <Card variant="outlined">
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2">Subtotal</Typography>
                        <Typography variant="body2">
                          ${selectedOrder.subtotal.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2">Envío</Typography>
                        <Typography variant="body2">
                          ${selectedOrder.shippingCost.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                        </Typography>
                      </Box>
                      {selectedOrder.discount > 0 && (
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body2" color="success.main">
                            Descuento {selectedOrder.couponCode && `(${selectedOrder.couponCode})`}
                          </Typography>
                          <Typography variant="body2" color="success.main">
                            -${selectedOrder.discount.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                          </Typography>
                        </Box>
                      )}
                      <Divider sx={{ my: 1 }} />
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="h6" fontWeight={700}>
                          Total
                        </Typography>
                        <Typography variant="h6" fontWeight={700}>
                          ${selectedOrder.total.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>

                {/* Update Status */}
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    select
                    label="Actualizar Estado"
                    value={selectedOrder.status}
                    onChange={(e) => handleUpdateStatus(selectedOrder.id, e.target.value as OrderStatus)}
                    disabled={updating}
                  >
                    <MenuItem value={OrderStatus.PENDING}>Pendiente</MenuItem>
                    <MenuItem value={OrderStatus.PROCESSING}>Procesando</MenuItem>
                    <MenuItem value={OrderStatus.SHIPPED}>Enviada</MenuItem>
                    <MenuItem value={OrderStatus.DELIVERED}>Entregada</MenuItem>
                    <MenuItem value={OrderStatus.CANCELLED}>Cancelada</MenuItem>
                    <MenuItem value={OrderStatus.REFUNDED}>Reembolsada</MenuItem>
                  </TextField>
                </Grid>

                {/* Notes */}
                {selectedOrder.customerNotes && (
                  <Grid item xs={12}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                          Notas del Cliente
                        </Typography>
                        <Typography variant="body2">{selectedOrder.customerNotes}</Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                )}
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseDialog}>Cerrar</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}
