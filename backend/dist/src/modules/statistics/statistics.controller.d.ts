import { StatisticsService } from './statistics.service';
import { DateRangeDto, StatsPeriodDto } from './dto/statistics.dto';
export declare class StatisticsController {
    private readonly statisticsService;
    constructor(statisticsService: StatisticsService);
    getDashboardStats(): Promise<{
        totalOrders: number;
        totalRevenue: number;
        averageOrderValue: number;
        totalSales: number;
        recentOrders: {
            customerName: string;
            customerEmail: string;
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
            id: string;
            createdAt: Date;
            updatedAt: Date;
            total: import("@prisma/client/runtime/library").Decimal;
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
        }[];
        lowStockProducts: {
            featuredImage: string;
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
                name: string;
                slug: string;
            };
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
            metaTitle: string | null;
            metaDescription: string | null;
            tags: string[];
            isFeatured: boolean;
            isOnSale: boolean;
            views: number;
            sales: number;
            categoryId: string | null;
        }[];
        topProducts: {
            product: {
                images: {
                    id: string;
                    order: number;
                    createdAt: Date;
                    url: string;
                    alt: string | null;
                    productId: string;
                }[];
                featuredImage: string;
                category: {
                    id: string;
                    name: string;
                    slug: string;
                };
                orderItems: {
                    quantity: number;
                    subtotal: import("@prisma/client/runtime/library").Decimal;
                }[];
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
                metaTitle: string | null;
                metaDescription: string | null;
                tags: string[];
                isFeatured: boolean;
                isOnSale: boolean;
                views: number;
                sales: number;
                categoryId: string | null;
            };
            totalSales: number;
            revenue: number;
        }[];
        salesByDay: {
            date: string;
            orders: number;
            revenue: number;
            sales: number;
        }[];
    }>;
    getSalesStats(dateRange: DateRangeDto): Promise<{
        salesByDay: unknown;
        totalRevenue: number;
        averageOrderValue: number;
        totalOrders: number;
    }>;
    getTopSellingProducts(limit?: number): Promise<{
        id: string;
        name: string;
        slug: string;
        price: import("@prisma/client/runtime/library").Decimal;
        image: string;
        category: string;
        sales: number;
        views: number;
        stock: number;
        orderCount: number;
    }[]>;
    getLowStockProducts(): Promise<({
        images: {
            id: string;
            order: number;
            createdAt: Date;
            url: string;
            alt: string | null;
            productId: string;
        }[];
        category: {
            name: string;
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
    })[]>;
    getProductStats(id: string): Promise<{
        productId: string;
        name: string;
        views: number;
        sales: number;
        stock: number;
        totalOrders: number;
        totalRevenue: number;
        totalUnitsSold: number;
        conversionRate: number;
    }>;
    getCategoryStats(): Promise<{
        id: string;
        name: string;
        slug: string;
        totalProducts: number;
        totalSales: number;
        totalRevenue: number;
    }[]>;
    getRevenueByPeriod(query: StatsPeriodDto): Promise<unknown>;
    getCustomerStats(): Promise<{
        totalCustomers: number;
        newCustomersThisMonth: number;
        topCustomers: {
            id: string;
            name: string;
            email: string;
            totalOrders: number;
            totalSpent: number;
        }[];
    }>;
    getOrderStatusDistribution(): Promise<{
        status: import(".prisma/client").$Enums.OrderStatus;
        count: number;
    }[]>;
}
