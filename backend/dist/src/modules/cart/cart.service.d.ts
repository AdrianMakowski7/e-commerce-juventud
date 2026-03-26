import { PrismaService } from '@/common/prisma/prisma.service';
import { AddToCartDto, UpdateCartItemDto } from './dto/cart.dto';
import { Decimal } from '@prisma/client/runtime/library';
export declare class CartService {
    private prisma;
    constructor(prisma: PrismaService);
    addToCart(userId: string | null, addToCartDto: AddToCartDto): Promise<{
        items: any[];
        subtotal: number;
        itemCount: number;
        id?: undefined;
        createdAt?: undefined;
        updatedAt?: undefined;
    } | {
        id: string;
        items: ({
            product: {
                images: {
                    id: string;
                    order: number;
                    createdAt: Date;
                    url: string;
                    alt: string | null;
                    productId: string;
                }[];
                category: {
                    id: string;
                    image: string | null;
                    isActive: boolean;
                    order: number;
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    description: string | null;
                    slug: string;
                    icon: string | null;
                    parentId: string | null;
                };
            } & {
                id: string;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                description: string | null;
                slug: string;
                sku: string | null;
                price: Decimal;
                compareAtPrice: Decimal | null;
                cost: Decimal | null;
                stock: number;
                lowStockThreshold: number;
                trackInventory: boolean;
                weight: Decimal | null;
                dimensions: string | null;
                featuredImage: string | null;
                metaTitle: string | null;
                metaDescription: string | null;
                tags: string[];
                isFeatured: boolean;
                isOnSale: boolean;
                views: number;
                sales: number;
                categoryId: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            productId: string;
            variantId: string | null;
            quantity: number;
            cartId: string;
            priceSnapshot: Decimal;
        })[];
        subtotal: number;
        itemCount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getCart(userId: string | null, sessionId?: string): Promise<{
        items: any[];
        subtotal: number;
        itemCount: number;
        id?: undefined;
        createdAt?: undefined;
        updatedAt?: undefined;
    } | {
        id: string;
        items: ({
            product: {
                images: {
                    id: string;
                    order: number;
                    createdAt: Date;
                    url: string;
                    alt: string | null;
                    productId: string;
                }[];
                category: {
                    id: string;
                    image: string | null;
                    isActive: boolean;
                    order: number;
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    description: string | null;
                    slug: string;
                    icon: string | null;
                    parentId: string | null;
                };
            } & {
                id: string;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                description: string | null;
                slug: string;
                sku: string | null;
                price: Decimal;
                compareAtPrice: Decimal | null;
                cost: Decimal | null;
                stock: number;
                lowStockThreshold: number;
                trackInventory: boolean;
                weight: Decimal | null;
                dimensions: string | null;
                featuredImage: string | null;
                metaTitle: string | null;
                metaDescription: string | null;
                tags: string[];
                isFeatured: boolean;
                isOnSale: boolean;
                views: number;
                sales: number;
                categoryId: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            productId: string;
            variantId: string | null;
            quantity: number;
            cartId: string;
            priceSnapshot: Decimal;
        })[];
        subtotal: number;
        itemCount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateCartItem(cartItemId: string, updateCartItemDto: UpdateCartItemDto): Promise<{
        items: any[];
        subtotal: number;
        itemCount: number;
        id?: undefined;
        createdAt?: undefined;
        updatedAt?: undefined;
    } | {
        id: string;
        items: ({
            product: {
                images: {
                    id: string;
                    order: number;
                    createdAt: Date;
                    url: string;
                    alt: string | null;
                    productId: string;
                }[];
                category: {
                    id: string;
                    image: string | null;
                    isActive: boolean;
                    order: number;
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    description: string | null;
                    slug: string;
                    icon: string | null;
                    parentId: string | null;
                };
            } & {
                id: string;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                description: string | null;
                slug: string;
                sku: string | null;
                price: Decimal;
                compareAtPrice: Decimal | null;
                cost: Decimal | null;
                stock: number;
                lowStockThreshold: number;
                trackInventory: boolean;
                weight: Decimal | null;
                dimensions: string | null;
                featuredImage: string | null;
                metaTitle: string | null;
                metaDescription: string | null;
                tags: string[];
                isFeatured: boolean;
                isOnSale: boolean;
                views: number;
                sales: number;
                categoryId: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            productId: string;
            variantId: string | null;
            quantity: number;
            cartId: string;
            priceSnapshot: Decimal;
        })[];
        subtotal: number;
        itemCount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    removeFromCart(cartItemId: string): Promise<{
        items: any[];
        subtotal: number;
        itemCount: number;
        id?: undefined;
        createdAt?: undefined;
        updatedAt?: undefined;
    } | {
        id: string;
        items: ({
            product: {
                images: {
                    id: string;
                    order: number;
                    createdAt: Date;
                    url: string;
                    alt: string | null;
                    productId: string;
                }[];
                category: {
                    id: string;
                    image: string | null;
                    isActive: boolean;
                    order: number;
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    description: string | null;
                    slug: string;
                    icon: string | null;
                    parentId: string | null;
                };
            } & {
                id: string;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                description: string | null;
                slug: string;
                sku: string | null;
                price: Decimal;
                compareAtPrice: Decimal | null;
                cost: Decimal | null;
                stock: number;
                lowStockThreshold: number;
                trackInventory: boolean;
                weight: Decimal | null;
                dimensions: string | null;
                featuredImage: string | null;
                metaTitle: string | null;
                metaDescription: string | null;
                tags: string[];
                isFeatured: boolean;
                isOnSale: boolean;
                views: number;
                sales: number;
                categoryId: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            productId: string;
            variantId: string | null;
            quantity: number;
            cartId: string;
            priceSnapshot: Decimal;
        })[];
        subtotal: number;
        itemCount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    clearCart(userId: string | null, sessionId?: string): Promise<{
        message: string;
    }>;
    mergeGuestCart(userId: string, sessionId: string): Promise<void>;
    private getOrCreateCart;
}
