import { CartService } from './cart.service';
import { AddToCartDto, UpdateCartItemDto } from './dto/cart.dto';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    addToCart(addToCartDto: AddToCartDto, req: any): Promise<{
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
                price: import("@prisma/client/runtime/library").Decimal;
                compareAtPrice: import("@prisma/client/runtime/library").Decimal | null;
                cost: import("@prisma/client/runtime/library").Decimal | null;
                stock: number;
                lowStockThreshold: number;
                trackInventory: boolean;
                weight: import("@prisma/client/runtime/library").Decimal | null;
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
            priceSnapshot: import("@prisma/client/runtime/library").Decimal;
        })[];
        subtotal: number;
        itemCount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    addToCartLegacy(addToCartDto: AddToCartDto, req: any): Promise<{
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
                price: import("@prisma/client/runtime/library").Decimal;
                compareAtPrice: import("@prisma/client/runtime/library").Decimal | null;
                cost: import("@prisma/client/runtime/library").Decimal | null;
                stock: number;
                lowStockThreshold: number;
                trackInventory: boolean;
                weight: import("@prisma/client/runtime/library").Decimal | null;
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
            priceSnapshot: import("@prisma/client/runtime/library").Decimal;
        })[];
        subtotal: number;
        itemCount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getCart(sessionId: string, req: any): Promise<{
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
                price: import("@prisma/client/runtime/library").Decimal;
                compareAtPrice: import("@prisma/client/runtime/library").Decimal | null;
                cost: import("@prisma/client/runtime/library").Decimal | null;
                stock: number;
                lowStockThreshold: number;
                trackInventory: boolean;
                weight: import("@prisma/client/runtime/library").Decimal | null;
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
            priceSnapshot: import("@prisma/client/runtime/library").Decimal;
        })[];
        subtotal: number;
        itemCount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateCartItem(id: string, updateCartItemDto: UpdateCartItemDto): Promise<{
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
                price: import("@prisma/client/runtime/library").Decimal;
                compareAtPrice: import("@prisma/client/runtime/library").Decimal | null;
                cost: import("@prisma/client/runtime/library").Decimal | null;
                stock: number;
                lowStockThreshold: number;
                trackInventory: boolean;
                weight: import("@prisma/client/runtime/library").Decimal | null;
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
            priceSnapshot: import("@prisma/client/runtime/library").Decimal;
        })[];
        subtotal: number;
        itemCount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateCartItemPut(id: string, updateCartItemDto: UpdateCartItemDto): Promise<{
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
                price: import("@prisma/client/runtime/library").Decimal;
                compareAtPrice: import("@prisma/client/runtime/library").Decimal | null;
                cost: import("@prisma/client/runtime/library").Decimal | null;
                stock: number;
                lowStockThreshold: number;
                trackInventory: boolean;
                weight: import("@prisma/client/runtime/library").Decimal | null;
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
            priceSnapshot: import("@prisma/client/runtime/library").Decimal;
        })[];
        subtotal: number;
        itemCount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateCartItemLegacy(id: string, updateCartItemDto: UpdateCartItemDto): Promise<{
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
                price: import("@prisma/client/runtime/library").Decimal;
                compareAtPrice: import("@prisma/client/runtime/library").Decimal | null;
                cost: import("@prisma/client/runtime/library").Decimal | null;
                stock: number;
                lowStockThreshold: number;
                trackInventory: boolean;
                weight: import("@prisma/client/runtime/library").Decimal | null;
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
            priceSnapshot: import("@prisma/client/runtime/library").Decimal;
        })[];
        subtotal: number;
        itemCount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    removeFromCart(id: string): Promise<{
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
                price: import("@prisma/client/runtime/library").Decimal;
                compareAtPrice: import("@prisma/client/runtime/library").Decimal | null;
                cost: import("@prisma/client/runtime/library").Decimal | null;
                stock: number;
                lowStockThreshold: number;
                trackInventory: boolean;
                weight: import("@prisma/client/runtime/library").Decimal | null;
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
            priceSnapshot: import("@prisma/client/runtime/library").Decimal;
        })[];
        subtotal: number;
        itemCount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    removeFromCartLegacy(id: string): Promise<{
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
                price: import("@prisma/client/runtime/library").Decimal;
                compareAtPrice: import("@prisma/client/runtime/library").Decimal | null;
                cost: import("@prisma/client/runtime/library").Decimal | null;
                stock: number;
                lowStockThreshold: number;
                trackInventory: boolean;
                weight: import("@prisma/client/runtime/library").Decimal | null;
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
            priceSnapshot: import("@prisma/client/runtime/library").Decimal;
        })[];
        subtotal: number;
        itemCount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    clearCart(sessionId: string, req: any): Promise<{
        message: string;
    }>;
    clearCartLegacy(sessionId: string, req: any): Promise<{
        message: string;
    }>;
    mergeGuestCart(sessionId: string, req: any): Promise<void>;
}
