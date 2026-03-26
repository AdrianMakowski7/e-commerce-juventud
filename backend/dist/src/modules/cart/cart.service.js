"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
let CartService = class CartService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async addToCart(userId, addToCartDto) {
        const { productId, variantId, quantity, sessionId } = addToCartDto;
        const product = await this.prisma.product.findUnique({
            where: { id: productId },
            include: {
                variants: {
                    where: { id: variantId },
                },
            },
        });
        if (!product || !product.isActive) {
            throw new common_1.NotFoundException('Product not found or inactive');
        }
        if (product.trackInventory) {
            const availableStock = variantId
                ? product.variants[0]?.stock || 0
                : product.stock;
            if (availableStock < quantity) {
                throw new common_1.BadRequestException('Insufficient stock');
            }
        }
        let cart = await this.getOrCreateCart(userId, sessionId);
        const existingItem = await this.prisma.cartItem.findFirst({
            where: {
                cartId: cart.id,
                productId,
                variantId: variantId || null,
            },
        });
        const price = variantId
            ? product.variants[0]?.price || product.price
            : product.price;
        if (existingItem) {
            const newQuantity = existingItem.quantity + quantity;
            if (product.trackInventory) {
                const availableStock = variantId
                    ? product.variants[0]?.stock || 0
                    : product.stock;
                if (availableStock < newQuantity) {
                    throw new common_1.BadRequestException('Insufficient stock for requested quantity');
                }
            }
            await this.prisma.cartItem.update({
                where: { id: existingItem.id },
                data: {
                    quantity: newQuantity,
                    priceSnapshot: price,
                },
            });
        }
        else {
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
        return this.getCart(userId, sessionId);
    }
    async getCart(userId, sessionId) {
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
    async updateCartItem(cartItemId, updateCartItemDto) {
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
            throw new common_1.NotFoundException('Cart item not found');
        }
        if (cartItem.product.trackInventory) {
            const availableStock = cartItem.variantId
                ? cartItem.product.variants.find((v) => v.id === cartItem.variantId)?.stock || 0
                : cartItem.product.stock;
            if (availableStock < updateCartItemDto.quantity) {
                throw new common_1.BadRequestException('Insufficient stock');
            }
        }
        await this.prisma.cartItem.update({
            where: { id: cartItemId },
            data: {
                quantity: updateCartItemDto.quantity,
            },
        });
        return this.getCart(cartItem.cart.userId, cartItem.cart.sessionId);
    }
    async removeFromCart(cartItemId) {
        const cartItem = await this.prisma.cartItem.findUnique({
            where: { id: cartItemId },
            include: {
                cart: true,
            },
        });
        if (!cartItem) {
            throw new common_1.NotFoundException('Cart item not found');
        }
        await this.prisma.cartItem.delete({
            where: { id: cartItemId },
        });
        return this.getCart(cartItem.cart.userId, cartItem.cart.sessionId);
    }
    async clearCart(userId, sessionId) {
        const cart = await this.prisma.cart.findFirst({
            where: userId ? { userId } : { sessionId },
        });
        if (!cart) {
            throw new common_1.NotFoundException('Cart not found');
        }
        await this.prisma.cartItem.deleteMany({
            where: { cartId: cart.id },
        });
        return { message: 'Cart cleared successfully' };
    }
    async mergeGuestCart(userId, sessionId) {
        const guestCart = await this.prisma.cart.findFirst({
            where: { sessionId },
            include: { items: true },
        });
        if (!guestCart || guestCart.items.length === 0) {
            return;
        }
        let userCart = await this.prisma.cart.findFirst({
            where: { userId },
            include: { items: true },
        });
        if (!userCart) {
            await this.prisma.cart.update({
                where: { id: guestCart.id },
                data: {
                    userId,
                    sessionId: null,
                },
            });
            return;
        }
        for (const guestItem of guestCart.items) {
            const existingItem = userCart.items.find((item) => item.productId === guestItem.productId &&
                item.variantId === guestItem.variantId);
            if (existingItem) {
                await this.prisma.cartItem.update({
                    where: { id: existingItem.id },
                    data: {
                        quantity: existingItem.quantity + guestItem.quantity,
                    },
                });
            }
            else {
                await this.prisma.cartItem.update({
                    where: { id: guestItem.id },
                    data: {
                        cartId: userCart.id,
                    },
                });
            }
        }
        await this.prisma.cart.delete({
            where: { id: guestCart.id },
        });
    }
    async getOrCreateCart(userId, sessionId) {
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
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CartService);
//# sourceMappingURL=cart.service.js.map