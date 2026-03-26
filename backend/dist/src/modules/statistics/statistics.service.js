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
exports.StatisticsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
let StatisticsService = class StatisticsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getDashboardStats() {
        const [totalOrders, totalRevenue, averageOrderValue, totalSales, recentOrders, lowStockProducts, topProducts, salesByDay,] = await Promise.all([
            this.prisma.order.count(),
            this.prisma.order.aggregate({
                where: { paymentStatus: 'PAID' },
                _sum: { total: true },
            }),
            this.prisma.order.aggregate({
                where: { paymentStatus: 'PAID' },
                _avg: { total: true },
            }),
            this.prisma.orderItem.aggregate({
                where: {
                    order: {
                        paymentStatus: 'PAID',
                    },
                },
                _sum: { quantity: true },
            }),
            this.prisma.order.findMany({
                take: 10,
                orderBy: { createdAt: 'desc' },
                include: {
                    user: {
                        select: {
                            id: true,
                            email: true,
                            name: true,
                        },
                    },
                    items: {
                        include: {
                            product: {
                                include: {
                                    images: {
                                        take: 1,
                                    },
                                },
                            },
                        },
                    },
                },
            }),
            this.prisma.product.findMany({
                where: {
                    isActive: true,
                    trackInventory: true,
                    stock: {
                        lte: this.prisma.product.fields.lowStockThreshold,
                    },
                },
                include: {
                    images: {
                        take: 1,
                    },
                    category: {
                        select: {
                            id: true,
                            name: true,
                            slug: true,
                        },
                    },
                },
                orderBy: {
                    stock: 'asc',
                },
            }),
            this.prisma.product.findMany({
                where: {
                    isActive: true,
                },
                take: 10,
                orderBy: {
                    sales: 'desc',
                },
                include: {
                    images: {
                        take: 1,
                    },
                    category: {
                        select: {
                            id: true,
                            name: true,
                            slug: true,
                        },
                    },
                    orderItems: {
                        where: {
                            order: {
                                paymentStatus: 'PAID',
                            },
                        },
                        select: {
                            quantity: true,
                            subtotal: true,
                        },
                    },
                },
            }),
            this.prisma.$queryRaw `
        SELECT
          DATE("createdAt") as date,
          COUNT(*)::bigint as orders,
          COALESCE(SUM(total), 0)::numeric as revenue
        FROM orders
        WHERE "paymentStatus" = 'PAID'
          AND "createdAt" >= NOW() - INTERVAL '30 days'
        GROUP BY DATE("createdAt")
        ORDER BY date ASC
      `,
        ]);
        const formattedRecentOrders = recentOrders.map((order) => ({
            ...order,
            customerName: order.user?.name || order.customerName,
            customerEmail: order.user?.email || order.customerEmail,
        }));
        const formattedTopProducts = topProducts.map((product) => {
            const totalSales = product.orderItems.reduce((sum, item) => sum + item.quantity, 0);
            const revenue = product.orderItems.reduce((sum, item) => sum + Number(item.subtotal), 0);
            return {
                product: {
                    ...product,
                    images: product.images || [],
                    featuredImage: product.images?.[0]?.url,
                },
                totalSales,
                revenue,
            };
        });
        const formattedSalesByDay = salesByDay.map((day) => ({
            date: day.date.toISOString(),
            orders: Number(day.orders),
            revenue: Number(day.revenue),
            sales: Number(day.orders),
        }));
        return {
            totalOrders,
            totalRevenue: Number(totalRevenue._sum.total || 0),
            averageOrderValue: Number(averageOrderValue._avg.total || 0),
            totalSales: Number(totalSales._sum.quantity || 0),
            recentOrders: formattedRecentOrders,
            lowStockProducts: lowStockProducts.map((product) => ({
                ...product,
                featuredImage: product.images?.[0]?.url,
            })),
            topProducts: formattedTopProducts,
            salesByDay: formattedSalesByDay,
        };
    }
    async getSalesStats(dateRange) {
        const where = {
            paymentStatus: 'PAID',
        };
        if (dateRange?.startDate || dateRange?.endDate) {
            where.createdAt = {};
            if (dateRange.startDate) {
                where.createdAt.gte = new Date(dateRange.startDate);
            }
            if (dateRange.endDate) {
                where.createdAt.lte = new Date(dateRange.endDate);
            }
        }
        const [salesByDay, totalRevenue, averageOrderValue, totalOrders] = await Promise.all([
            this.prisma.$queryRaw `
        SELECT
          DATE(created_at) as date,
          COUNT(*) as orders,
          SUM(total) as revenue
        FROM orders
        WHERE payment_status = 'PAID'
          AND created_at >= NOW() - INTERVAL '30 days'
        GROUP BY DATE(created_at)
        ORDER BY date ASC
      `,
            this.prisma.order.aggregate({
                where,
                _sum: { total: true },
            }),
            this.prisma.order.aggregate({
                where,
                _avg: { total: true },
            }),
            this.prisma.order.count({ where }),
        ]);
        return {
            salesByDay,
            totalRevenue: Number(totalRevenue._sum.total || 0),
            averageOrderValue: Number(averageOrderValue._avg.total || 0),
            totalOrders,
        };
    }
    async getTopSellingProducts(limit = 10) {
        const products = await this.prisma.product.findMany({
            where: {
                isActive: true,
            },
            include: {
                images: {
                    take: 1,
                },
                category: {
                    select: {
                        name: true,
                    },
                },
                _count: {
                    select: {
                        orderItems: true,
                    },
                },
            },
            orderBy: {
                sales: 'desc',
            },
            take: limit,
        });
        return products.map((product) => ({
            id: product.id,
            name: product.name,
            slug: product.slug,
            price: product.price,
            image: product.images[0]?.url,
            category: product.category?.name,
            sales: product.sales,
            views: product.views,
            stock: product.stock,
            orderCount: product._count.orderItems,
        }));
    }
    async getProductStats(productId) {
        const product = await this.prisma.product.findUnique({
            where: { id: productId },
            include: {
                orderItems: {
                    where: {
                        order: {
                            paymentStatus: 'PAID',
                        },
                    },
                    include: {
                        order: true,
                    },
                },
                _count: {
                    select: {
                        orderItems: true,
                    },
                },
            },
        });
        if (!product) {
            return null;
        }
        const totalRevenue = product.orderItems.reduce((sum, item) => {
            return sum + Number(item.subtotal);
        }, 0);
        const totalUnitsSold = product.orderItems.reduce((sum, item) => {
            return sum + item.quantity;
        }, 0);
        return {
            productId: product.id,
            name: product.name,
            views: product.views,
            sales: product.sales,
            stock: product.stock,
            totalOrders: product._count.orderItems,
            totalRevenue,
            totalUnitsSold,
            conversionRate: product.views > 0 ? (product.sales / product.views) * 100 : 0,
        };
    }
    async getCategoryStats() {
        const categories = await this.prisma.productCategory.findMany({
            where: { isActive: true },
            include: {
                products: {
                    where: { isActive: true },
                    include: {
                        orderItems: {
                            where: {
                                order: {
                                    paymentStatus: 'PAID',
                                },
                            },
                            include: {
                                order: true,
                            },
                        },
                    },
                },
            },
        });
        return categories.map((category) => {
            const totalProducts = category.products.length;
            const totalSales = category.products.reduce((sum, product) => sum + product.sales, 0);
            const totalRevenue = category.products.reduce((sum, product) => {
                const productRevenue = product.orderItems.reduce((itemSum, item) => itemSum + Number(item.subtotal), 0);
                return sum + productRevenue;
            }, 0);
            return {
                id: category.id,
                name: category.name,
                slug: category.slug,
                totalProducts,
                totalSales,
                totalRevenue,
            };
        });
    }
    async getRevenueByPeriod(period = 'month') {
        let dateFormat;
        let interval;
        switch (period) {
            case 'day':
                dateFormat = '%Y-%m-%d %H:00:00';
                interval = '24 hours';
                break;
            case 'week':
                dateFormat = '%Y-%m-%d';
                interval = '7 days';
                break;
            case 'year':
                dateFormat = '%Y-%m';
                interval = '12 months';
                break;
            case 'month':
            default:
                dateFormat = '%Y-%m-%d';
                interval = '30 days';
                break;
        }
        const revenueData = await this.prisma.$queryRaw `
      SELECT
        TO_CHAR(created_at, ${dateFormat}) as period,
        COUNT(*) as orders,
        SUM(total) as revenue,
        AVG(total) as average_order_value
      FROM orders
      WHERE payment_status = 'PAID'
        AND created_at >= NOW() - INTERVAL '1 ${interval}'
      GROUP BY period
      ORDER BY period ASC
    `;
        return revenueData;
    }
    async getCustomerStats() {
        const [totalCustomers, newCustomersThisMonth, topCustomers] = await Promise.all([
            this.prisma.user.count(),
            this.prisma.user.count({
                where: {
                    createdAt: {
                        gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
                    },
                },
            }),
            this.prisma.user.findMany({
                include: {
                    orders: {
                        where: {
                            paymentStatus: 'PAID',
                        },
                    },
                    _count: {
                        select: {
                            orders: true,
                        },
                    },
                },
                orderBy: {
                    orders: {
                        _count: 'desc',
                    },
                },
                take: 10,
            }),
        ]);
        const topCustomersFormatted = topCustomers.map((customer) => {
            const totalSpent = customer.orders.reduce((sum, order) => sum + Number(order.total), 0);
            return {
                id: customer.id,
                name: customer.name,
                email: customer.email,
                totalOrders: customer._count.orders,
                totalSpent,
            };
        });
        return {
            totalCustomers,
            newCustomersThisMonth,
            topCustomers: topCustomersFormatted,
        };
    }
    async getLowStockProducts() {
        return this.prisma.product.findMany({
            where: {
                isActive: true,
                trackInventory: true,
                stock: {
                    lte: this.prisma.product.fields.lowStockThreshold,
                },
            },
            include: {
                images: {
                    take: 1,
                },
                category: {
                    select: {
                        name: true,
                    },
                },
            },
            orderBy: {
                stock: 'asc',
            },
        });
    }
    async getOrderStatusDistribution() {
        const statusCounts = await this.prisma.order.groupBy({
            by: ['status'],
            _count: {
                status: true,
            },
        });
        return statusCounts.map((item) => ({
            status: item.status,
            count: item._count.status,
        }));
    }
};
exports.StatisticsService = StatisticsService;
exports.StatisticsService = StatisticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StatisticsService);
//# sourceMappingURL=statistics.service.js.map