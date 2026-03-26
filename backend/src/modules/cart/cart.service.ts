import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '@/common/prisma/prisma.service';
import { AddToCartDto, UpdateCartItemDto } from './dto/cart.dto';
import { Decimal } from '@prisma/client/runtime/library';

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async addToCart(userId: string | null, addToCartDto: AddToCartDto) {
    const { productId, variantId, quantity, sessionId } = addToCartDto;

    // Validar que el producto exista y esté activo
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
      include: {
        variants: {
          where: { id: variantId },
        },
      },
    });

    if (!product || !product.isActive) {
      throw new NotFoundException('Product not found or inactive');
    }

    // Validar stock
    if (product.trackInventory) {
      const availableStock = variantId
        ? product.variants[0]?.stock || 0
        : product.stock;

      if (availableStock < quantity) {
        throw new BadRequestException('Insufficient stock');
      }
    }

    // Obtener o crear carrito
    let cart = await this.getOrCreateCart(userId, sessionId);

    // Verificar si el producto ya está en el carrito
    const existingItem = await this.prisma.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId,
        variantId: variantId || null,
      },
    });

    // Determinar el precio
    const price = variantId
      ? product.variants[0]?.price || product.price
      : product.price;

    if (existingItem) {
      // Actualizar cantidad
      const newQuantity = existingItem.quantity + quantity;

      // Validar stock nuevamente con la nueva cantidad
      if (product.trackInventory) {
        const availableStock = variantId
          ? product.variants[0]?.stock || 0
          : product.stock;

        if (availableStock < newQuantity) {
          throw new BadRequestException('Insufficient stock for requested quantity');
        }
      }

      await this.prisma.cartItem.update({
        where: { id: existingItem.id },
        data: {
          quantity: newQuantity,
          priceSnapshot: price,
        },
      });
    } else {
      // Crear nuevo item en el carrito
      await this.prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId,
          variantId,
          quantity,
          priceSnapshot: price,
        },
      });
    }

    // Retornar el carrito completo actualizado
    return this.getCart(userId, sessionId);
  }

  async getCart(userId: string | null, sessionId?: string) {
    const cart = await this.prisma.cart.findFirst({
      where: userId ? { userId } : { sessionId },
      include: {
        items: {
          include: {
            product: {
              include: {
                images: { take: 1 },
                category: true,
              },
            },
          },
        },
      },
    });

    if (!cart) {
      return {
        items: [],
        subtotal: 0,
        itemCount: 0,
      };
    }

    // Calcular subtotal
    const subtotal = cart.items.reduce((sum, item) => {
      const itemTotal = Number(item.priceSnapshot) * item.quantity;
      return sum + itemTotal;
    }, 0);

    const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      id: cart.id,
      items: cart.items,
      subtotal,
      itemCount,
      createdAt: cart.createdAt,
      updatedAt: cart.updatedAt,
    };
  }

  async updateCartItem(cartItemId: string, updateCartItemDto: UpdateCartItemDto) {
    const cartItem = await this.prisma.cartItem.findUnique({
      where: { id: cartItemId },
      include: {
        product: {
          include: {
            variants: true,
          },
        },
        cart: true,
      },
    });

    if (!cartItem) {
      throw new NotFoundException('Cart item not found');
    }

    // Validar stock
    if (cartItem.product.trackInventory) {
      const availableStock = cartItem.variantId
        ? cartItem.product.variants.find((v) => v.id === cartItem.variantId)?.stock || 0
        : cartItem.product.stock;

      if (availableStock < updateCartItemDto.quantity) {
        throw new BadRequestException('Insufficient stock');
      }
    }

    await this.prisma.cartItem.update({
      where: { id: cartItemId },
      data: {
        quantity: updateCartItemDto.quantity,
      },
    });

    // Retornar el carrito completo actualizado
    return this.getCart(cartItem.cart.userId, cartItem.cart.sessionId);
  }

  async removeFromCart(cartItemId: string) {
    const cartItem = await this.prisma.cartItem.findUnique({
      where: { id: cartItemId },
      include: {
        cart: true,
      },
    });

    if (!cartItem) {
      throw new NotFoundException('Cart item not found');
    }

    await this.prisma.cartItem.delete({
      where: { id: cartItemId },
    });

    // Retornar el carrito completo actualizado
    return this.getCart(cartItem.cart.userId, cartItem.cart.sessionId);
  }

  async clearCart(userId: string | null, sessionId?: string) {
    const cart = await this.prisma.cart.findFirst({
      where: userId ? { userId } : { sessionId },
    });

    if (!cart) {
      throw new NotFoundException('Cart not found');
    }

    await this.prisma.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    return { message: 'Cart cleared successfully' };
  }

  async mergeGuestCart(userId: string, sessionId: string) {
    // Obtener carrito de invitado
    const guestCart = await this.prisma.cart.findFirst({
      where: { sessionId },
      include: { items: true },
    });

    if (!guestCart || guestCart.items.length === 0) {
      return;
    }

    // Obtener o crear carrito del usuario
    let userCart = await this.prisma.cart.findFirst({
      where: { userId },
      include: { items: true },
    });

    if (!userCart) {
      // Convertir el carrito de invitado en el carrito del usuario
      await this.prisma.cart.update({
        where: { id: guestCart.id },
        data: {
          userId,
          sessionId: null,
        },
      });
      return;
    }

    // Fusionar items del carrito de invitado al carrito del usuario
    for (const guestItem of guestCart.items) {
      const existingItem = userCart.items.find(
        (item) =>
          item.productId === guestItem.productId &&
          item.variantId === guestItem.variantId,
      );

      if (existingItem) {
        // Actualizar cantidad
        await this.prisma.cartItem.update({
          where: { id: existingItem.id },
          data: {
            quantity: existingItem.quantity + guestItem.quantity,
          },
        });
      } else {
        // Mover item al carrito del usuario
        await this.prisma.cartItem.update({
          where: { id: guestItem.id },
          data: {
            cartId: userCart.id,
          },
        });
      }
    }

    // Eliminar carrito de invitado
    await this.prisma.cart.delete({
      where: { id: guestCart.id },
    });
  }

  private async getOrCreateCart(userId: string | null, sessionId?: string) {
    let cart = await this.prisma.cart.findFirst({
      where: userId ? { userId } : { sessionId },
    });

    if (!cart) {
      cart = await this.prisma.cart.create({
        data: userId ? { userId } : { sessionId },
      });
    }

    return cart;
  }
}
