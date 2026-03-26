import { OrdersService } from './orders.service';
import { CreateOrderDto, UpdateOrderStatusDto, OrderQueryDto } from './dto/order.dto';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    create(createOrderDto: CreateOrderDto, req: any): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
        };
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
            productId: string;
            productImage: string | null;
            quantity: number;
            subtotal: import("@prisma/client/runtime/library").Decimal;
            productName: string;
            variantName: string | null;
            unitPrice: import("@prisma/client/runtime/library").Decimal;
            orderId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        total: import("@prisma/client/runtime/library").Decimal;
        customerEmail: string;
        customerName: string;
        customerPhone: string | null;
        shippingAddress: import("@prisma/client/runtime/library").JsonValue;
        customerNotes: string | null;
        couponCode: string | null;
        status: import(".prisma/client").$Enums.OrderStatus;
        adminNotes: string | null;
        paymentStatus: import(".prisma/client").$Enums.PaymentStatus;
        orderNumber: string;
        subtotal: import("@prisma/client/runtime/library").Decimal;
        shippingCost: import("@prisma/client/runtime/library").Decimal;
        tax: import("@prisma/client/runtime/library").Decimal;
        discount: import("@prisma/client/runtime/library").Decimal;
        paidAt: Date | null;
        shippedAt: Date | null;
        deliveredAt: Date | null;
        cancelledAt: Date | null;
        userId: string | null;
        couponId: string | null;
    }>;
    findAll(query: OrderQueryDto): Promise<{
        data: ({
            user: {
                id: string;
                name: string;
                email: string;
            };
            payment: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                status: import(".prisma/client").$Enums.PaymentStatus;
                paidAt: Date | null;
                orderId: string;
                provider: import(".prisma/client").$Enums.PaymentProvider;
                providerPaymentId: string | null;
                preferenceId: string | null;
                amount: import("@prisma/client/runtime/library").Decimal;
                currency: string;
                paymentMethod: string | null;
                paymentDetails: import("@prisma/client/runtime/library").JsonValue | null;
            };
            items: ({
                product: {
                    id: string;
                    name: string;
                    slug: string;
                };
            } & {
                id: string;
                createdAt: Date;
                productId: string;
                productImage: string | null;
                quantity: number;
                subtotal: import("@prisma/client/runtime/library").Decimal;
                productName: string;
                variantName: string | null;
                unitPrice: import("@prisma/client/runtime/library").Decimal;
                orderId: string;
            })[];
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            total: import("@prisma/client/runtime/library").Decimal;
            customerEmail: string;
            customerName: string;
            customerPhone: string | null;
            shippingAddress: import("@prisma/client/runtime/library").JsonValue;
            customerNotes: string | null;
            couponCode: string | null;
            status: import(".prisma/client").$Enums.OrderStatus;
            adminNotes: string | null;
            paymentStatus: import(".prisma/client").$Enums.PaymentStatus;
            orderNumber: string;
            subtotal: import("@prisma/client/runtime/library").Decimal;
            shippingCost: import("@prisma/client/runtime/library").Decimal;
            tax: import("@prisma/client/runtime/library").Decimal;
            discount: import("@prisma/client/runtime/library").Decimal;
            paidAt: Date | null;
            shippedAt: Date | null;
            deliveredAt: Date | null;
            cancelledAt: Date | null;
            userId: string | null;
            couponId: string | null;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getOrderStats(): Promise<{
        totalOrders: number;
        totalRevenue: number | import("@prisma/client/runtime/library").Decimal;
        pendingOrders: number;
        processingOrders: number;
    }>;
    findUserOrders(req: any): Promise<({
        payment: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import(".prisma/client").$Enums.PaymentStatus;
            paidAt: Date | null;
            orderId: string;
            provider: import(".prisma/client").$Enums.PaymentProvider;
            providerPaymentId: string | null;
            preferenceId: string | null;
            amount: import("@prisma/client/runtime/library").Decimal;
            currency: string;
            paymentMethod: string | null;
            paymentDetails: import("@prisma/client/runtime/library").JsonValue | null;
        };
        items: ({
            product: {
                id: string;
                name: string;
                slug: string;
            };
        } & {
            id: string;
            createdAt: Date;
            productId: string;
            productImage: string | null;
            quantity: number;
            subtotal: import("@prisma/client/runtime/library").Decimal;
            productName: string;
            variantName: string | null;
            unitPrice: import("@prisma/client/runtime/library").Decimal;
            orderId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        total: import("@prisma/client/runtime/library").Decimal;
        customerEmail: string;
        customerName: string;
        customerPhone: string | null;
        shippingAddress: import("@prisma/client/runtime/library").JsonValue;
        customerNotes: string | null;
        couponCode: string | null;
        status: import(".prisma/client").$Enums.OrderStatus;
        adminNotes: string | null;
        paymentStatus: import(".prisma/client").$Enums.PaymentStatus;
        orderNumber: string;
        subtotal: import("@prisma/client/runtime/library").Decimal;
        shippingCost: import("@prisma/client/runtime/library").Decimal;
        tax: import("@prisma/client/runtime/library").Decimal;
        discount: import("@prisma/client/runtime/library").Decimal;
        paidAt: Date | null;
        shippedAt: Date | null;
        deliveredAt: Date | null;
        cancelledAt: Date | null;
        userId: string | null;
        couponId: string | null;
    })[]>;
    findByOrderNumber(orderNumber: string): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
        };
        payment: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import(".prisma/client").$Enums.PaymentStatus;
            paidAt: Date | null;
            orderId: string;
            provider: import(".prisma/client").$Enums.PaymentProvider;
            providerPaymentId: string | null;
            preferenceId: string | null;
            amount: import("@prisma/client/runtime/library").Decimal;
            currency: string;
            paymentMethod: string | null;
            paymentDetails: import("@prisma/client/runtime/library").JsonValue | null;
        };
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
            productId: string;
            productImage: string | null;
            quantity: number;
            subtotal: import("@prisma/client/runtime/library").Decimal;
            productName: string;
            variantName: string | null;
            unitPrice: import("@prisma/client/runtime/library").Decimal;
            orderId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        total: import("@prisma/client/runtime/library").Decimal;
        customerEmail: string;
        customerName: string;
        customerPhone: string | null;
        shippingAddress: import("@prisma/client/runtime/library").JsonValue;
        customerNotes: string | null;
        couponCode: string | null;
        status: import(".prisma/client").$Enums.OrderStatus;
        adminNotes: string | null;
        paymentStatus: import(".prisma/client").$Enums.PaymentStatus;
        orderNumber: string;
        subtotal: import("@prisma/client/runtime/library").Decimal;
        shippingCost: import("@prisma/client/runtime/library").Decimal;
        tax: import("@prisma/client/runtime/library").Decimal;
        discount: import("@prisma/client/runtime/library").Decimal;
        paidAt: Date | null;
        shippedAt: Date | null;
        deliveredAt: Date | null;
        cancelledAt: Date | null;
        userId: string | null;
        couponId: string | null;
    }>;
    findOne(id: string): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
        };
        payment: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import(".prisma/client").$Enums.PaymentStatus;
            paidAt: Date | null;
            orderId: string;
            provider: import(".prisma/client").$Enums.PaymentProvider;
            providerPaymentId: string | null;
            preferenceId: string | null;
            amount: import("@prisma/client/runtime/library").Decimal;
            currency: string;
            paymentMethod: string | null;
            paymentDetails: import("@prisma/client/runtime/library").JsonValue | null;
        };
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
            productId: string;
            productImage: string | null;
            quantity: number;
            subtotal: import("@prisma/client/runtime/library").Decimal;
            productName: string;
            variantName: string | null;
            unitPrice: import("@prisma/client/runtime/library").Decimal;
            orderId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        total: import("@prisma/client/runtime/library").Decimal;
        customerEmail: string;
        customerName: string;
        customerPhone: string | null;
        shippingAddress: import("@prisma/client/runtime/library").JsonValue;
        customerNotes: string | null;
        couponCode: string | null;
        status: import(".prisma/client").$Enums.OrderStatus;
        adminNotes: string | null;
        paymentStatus: import(".prisma/client").$Enums.PaymentStatus;
        orderNumber: string;
        subtotal: import("@prisma/client/runtime/library").Decimal;
        shippingCost: import("@prisma/client/runtime/library").Decimal;
        tax: import("@prisma/client/runtime/library").Decimal;
        discount: import("@prisma/client/runtime/library").Decimal;
        paidAt: Date | null;
        shippedAt: Date | null;
        deliveredAt: Date | null;
        cancelledAt: Date | null;
        userId: string | null;
        couponId: string | null;
    }>;
    updateStatus(id: string, updateOrderStatusDto: UpdateOrderStatusDto): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
        };
        payment: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import(".prisma/client").$Enums.PaymentStatus;
            paidAt: Date | null;
            orderId: string;
            provider: import(".prisma/client").$Enums.PaymentProvider;
            providerPaymentId: string | null;
            preferenceId: string | null;
            amount: import("@prisma/client/runtime/library").Decimal;
            currency: string;
            paymentMethod: string | null;
            paymentDetails: import("@prisma/client/runtime/library").JsonValue | null;
        };
        items: ({
            product: {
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
            productId: string;
            productImage: string | null;
            quantity: number;
            subtotal: import("@prisma/client/runtime/library").Decimal;
            productName: string;
            variantName: string | null;
            unitPrice: import("@prisma/client/runtime/library").Decimal;
            orderId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        total: import("@prisma/client/runtime/library").Decimal;
        customerEmail: string;
        customerName: string;
        customerPhone: string | null;
        shippingAddress: import("@prisma/client/runtime/library").JsonValue;
        customerNotes: string | null;
        couponCode: string | null;
        status: import(".prisma/client").$Enums.OrderStatus;
        adminNotes: string | null;
        paymentStatus: import(".prisma/client").$Enums.PaymentStatus;
        orderNumber: string;
        subtotal: import("@prisma/client/runtime/library").Decimal;
        shippingCost: import("@prisma/client/runtime/library").Decimal;
        tax: import("@prisma/client/runtime/library").Decimal;
        discount: import("@prisma/client/runtime/library").Decimal;
        paidAt: Date | null;
        shippedAt: Date | null;
        deliveredAt: Date | null;
        cancelledAt: Date | null;
        userId: string | null;
        couponId: string | null;
    }>;
}
