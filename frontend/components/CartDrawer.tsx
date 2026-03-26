'use client';

import React from 'react';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  Divider,
  Button,
  Avatar,
  TextField,
  CircularProgress,
} from '@mui/material';
import {
  Close,
  Add,
  Remove,
  Delete,
  ShoppingBag,
  ArrowForward,
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/lib/stores/cartStore';
import { formatCurrency } from '@/lib/utils/formatters';
import { useSnackbar } from 'notistack';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const router = useRouter();
  const { cart, isLoading, updateQuantity, removeItem, getTotal } = useCartStore();
  const { enqueueSnackbar } = useSnackbar();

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
    onClose();
    router.push('/store/checkout');
  };

  const total = getTotal();
  const itemsCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: 420 },
          bgcolor: 'background.default',
        },
      }}
    >
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Box
          sx={{
            p: 2.5,
            bgcolor: 'primary.main',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <ShoppingBag />
            <Box>
              <Typography variant="h6" fontWeight={700}>
                Mi Carrito
              </Typography>
              <Typography variant="caption">
                {itemsCount} {itemsCount === 1 ? 'producto' : 'productos'}
              </Typography>
            </Box>
          </Box>
          <IconButton color="inherit" onClick={onClose}>
            <Close />
          </IconButton>
        </Box>

        {/* Cart Items */}
        {isLoading ? (
          <Box
            sx={{
              flexGrow: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CircularProgress />
          </Box>
        ) : !cart || !cart.items || cart.items.length === 0 ? (
          <Box
            sx={{
              flexGrow: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              p: 4,
              textAlign: 'center',
            }}
          >
            <ShoppingBag sx={{ fontSize: 80, color: 'grey.300', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Tu carrito esta vacio
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Agrega productos para comenzar tu compra
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={() => {
                onClose();
                router.push('/store');
              }}
            >
              Ir a la Tienda
            </Button>
          </Box>
        ) : (
          <>
            <List sx={{ flexGrow: 1, overflow: 'auto', p: 0 }}>
              {cart.items.map((item, index) => (
                <React.Fragment key={item.id}>
                  <ListItem
                    sx={{
                      py: 2,
                      px: 2.5,
                      alignItems: 'flex-start',
                      gap: 2,
                    }}
                  >
                    {/* Product Image */}
                    <Avatar
                      variant="rounded"
                      src={
                        item.product.featuredImage ||
                        item.product.images?.[0]?.url ||
                        `https://placehold.co/100x100/000000/FFD700?text=Product`
                      }
                      alt={item.product.name}
                      sx={{ width: 80, height: 80 }}
                    />

                    {/* Product Info */}
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <Typography
                        variant="subtitle2"
                        fontWeight={600}
                        sx={{
                          mb: 0.5,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                        }}
                      >
                        {item.product.name}
                      </Typography>

                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {formatCurrency(item.priceSnapshot)}
                      </Typography>

                      {/* Quantity Controls */}
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <IconButton
                          size="small"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          sx={{
                            bgcolor: 'grey.100',
                            '&:hover': { bgcolor: 'grey.200' },
                          }}
                        >
                          <Remove fontSize="small" />
                        </IconButton>

                        <Typography
                          variant="body2"
                          fontWeight={600}
                          sx={{ minWidth: 30, textAlign: 'center' }}
                        >
                          {item.quantity}
                        </Typography>

                        <IconButton
                          size="small"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                          sx={{
                            bgcolor: 'grey.100',
                            '&:hover': { bgcolor: 'grey.200' },
                          }}
                        >
                          <Add fontSize="small" />
                        </IconButton>

                        <IconButton
                          size="small"
                          onClick={() => handleRemoveItem(item.id)}
                          sx={{
                            ml: 'auto',
                            color: 'error.main',
                          }}
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </Box>

                      {/* Subtotal */}
                      <Typography
                        variant="subtitle2"
                        fontWeight={700}
                        sx={{ mt: 1 }}
                      >
                        Subtotal: {formatCurrency(item.priceSnapshot * item.quantity)}
                      </Typography>
                    </Box>
                  </ListItem>
                  {index < cart.items.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>

            {/* Footer with Total and Checkout */}
            <Box
              sx={{
                borderTop: 1,
                borderColor: 'divider',
                p: 2.5,
                bgcolor: 'background.paper',
              }}
            >
              {/* Total */}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 2,
                }}
              >
                <Typography variant="h6" fontWeight={700}>
                  Total
                </Typography>
                <Typography variant="h5" fontWeight={700} color="primary">
                  {formatCurrency(total)}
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
                  fontSize: '1rem',
                  mb: 1,
                }}
              >
                Finalizar Compra
              </Button>

              {/* Continue Shopping */}
              <Button
                fullWidth
                variant="outlined"
                color="primary"
                onClick={() => {
                  onClose();
                  router.push('/store');
                }}
              >
                Seguir Comprando
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Drawer>
  );
}
