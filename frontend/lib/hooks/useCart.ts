import { useCartStore } from '@/lib/stores/cartStore';
import { useSnackbar } from 'notistack';

export const useCart = () => {
  const cartStore = useCartStore();
  const { enqueueSnackbar } = useSnackbar();

  const addToCart = async (productId: string, quantity: number = 1, variantId?: string) => {
    try {
      await cartStore.addItem(productId, quantity, variantId);
      enqueueSnackbar('Producto agregado al carrito', { variant: 'success' });
      return true;
    } catch (error) {
      enqueueSnackbar('Error al agregar al carrito', { variant: 'error' });
      return false;
    }
  };

  const removeFromCart = async (itemId: string) => {
    try {
      await cartStore.removeItem(itemId);
      enqueueSnackbar('Producto eliminado del carrito', { variant: 'success' });
      return true;
    } catch (error) {
      enqueueSnackbar('Error al eliminar del carrito', { variant: 'error' });
      return false;
    }
  };

  const updateCartItemQuantity = async (itemId: string, quantity: number) => {
    try {
      await cartStore.updateQuantity(itemId, quantity);
      return true;
    } catch (error) {
      enqueueSnackbar('Error al actualizar cantidad', { variant: 'error' });
      return false;
    }
  };

  const clearCartWithConfirmation = async () => {
    if (window.confirm('Estas seguro de vaciar el carrito?')) {
      try {
        await cartStore.clearCart();
        enqueueSnackbar('Carrito vaciado', { variant: 'success' });
        return true;
      } catch (error) {
        enqueueSnackbar('Error al vaciar carrito', { variant: 'error' });
        return false;
      }
    }
    return false;
  };

  return {
    ...cartStore,
    addToCart,
    removeFromCart,
    updateCartItemQuantity,
    clearCartWithConfirmation,
  };
};
