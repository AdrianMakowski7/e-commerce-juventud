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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
const library_1 = require("@prisma/client/runtime/library");
let OrdersService = class OrdersService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, createOrderDto) {
        const { items, shippingAddress, ...orderData } = createOrderDto;
        if (!items || items.length === 0) {
            throw new common_1.BadRequestException('Order must have at least one item');
        }
        const productIds = items.map((item) => item.productId);
        const products = await this.prisma.product.findMany({
            where: { id: { in: productIds } },
            include: {
                variants: true,
                images: { take: 1 },
            },
        });
        if (products.length !== productIds.length) {
            throw new common_1.BadRequestException('One or more products not found');
        }
        let subtotal = new library_1.Decimal(0);
        const orderItems = [];
        for (const item of items) {
            const product = products.find((p) => p.id === item.productId);
            if (!product || !product.isActive) {
                throw new common_1.BadRequestException(`Product ${product?.name || item.productId} is not available`);
            }
            let availableStock = product.stock;
            let unitPrice = product.price;
            let variantName = null;
            if (item.variantId) {
                const variant = product.variants.find((v) => v.id === item.variantId);
                if (!variant || !variant.isActive) {
                    throw new common_1.BadRequestException(`Variant not available for product ${product.name}`);
                }
                availableStock = variant.stock;
                unitPrice = variant.price || product.price;
                variantName = variant.name;
            }
            if (product.trackInventory && availableStock < item.quantity) {
                throw new common_1.BadRequestException(`Insufficient stock for product ${product.name}`);
            }
            const itemSubtotal = unitPrice.mul(item.quantity);
            subtotal = subtotal.add(itemSubtotal);
            orderItems.push({
                productId: product.id,
                productName: product.name,
                productImage: product.images[0]?.url || null,
                variantName,
                quantity: item.quantity,
                unitPrice,
                subtotal: itemSubtotal,
            });
        }
        const shippingCost = new library_1.Decimal(0);
        const tax = new library_1.Decimal(0);
        const discount = new library_1.Decimal(0);
        const total = subtotal.add(shippingCost).add(tax).sub(discount);
        const orderNumber = await this.generateOrderNumber();
        const order = await this.prisma.order.create({
            data: {
                orderNumber,
                userId,
                customerEmail: orderData.customerEmail,
                customerName: orderData.customerName,
                customerPhone: orderData.customerPhone,
                shippingAddress: shippingAddress,
                subtotal,
                shippingCost,
                tax,
                discount,
                total,
                customerNotes: orderData.customerNotes,
                items: {
                    create: orderItems,
                },
            },
            include: {
                items: {
                    include: {
                        product: {
                            include: {
                                images: { take: 1 },
                            },
                        },
                    },
                },
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        });
        for (const item of items) {
            const product = products.find((p) => p.id === item.productId);
            if (product.trackInventory) {
                if (item.variantId) {
                    const variant = product.variants.find((v) => v.id === item.variantId);
                    await this.prisma.productVariant.update({
                        where: { id: variant.id },
                        data: {
                            stock: {
                                decrement: item.quantity,
                            },
                        },
                    });
                }
                else {
                    await this.prisma.product.update({
                        where: { id: product.id },
                        data: {
                            stock: {
                                decrement: item.quantity,
                            },
                        },
                    });
                }
            }
        }
        return order;
    }
    async findAll(query) {
        const { status, paymentStatus, search, page = 1, limit = 20 } = query;
        const skip = (page - 1) * limit;
        const where = {};
        if (status) {
            where.status = status;
        }
        if (paymentStatus) {
            where.paymentStatus = paymentStatus;
        }
        if (search) {
            where.OR = [
                { orderNumber: { contains: search, mode: 'insensitive' } },
                { customerEmail: { contains: search, mode: 'insensitive' } },
                { customerName: { contains: search, mode: 'insensitive' } },
            ];
        }
        const [orders, total] = await Promise.all([
            this.prisma.order.findMany({
                where,
                include: {
                    items: {
                        include: {
                            product: {
                                select: {
                                    id: true,
                                    name: true,
                                    slug: true,
                                },
                            },
                        },
                    },
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                    payment: true,
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
            }),
            this.prisma.order.count({ where }),
        ]);
        return {
            data: orders,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async findOne(id) {
        const order = await this.prisma.order.findUnique({
            where: { id },
            include: {
                items: {
                    include: {
                        product: {
                            include: {
                                images: { take: 1 },
                            },
                        },
                    },
                },
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                payment: true,
            },
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        return order;
    }
    async findByOrderNumber(orderNumber) {
        const order = await this.prisma.order.findUnique({
            where: { orderNumber },
            include: {
                items: {
                    include: {
                        product: {
                            include: {
                                images: { take: 1 },
                            },
                        },
                    },
                },
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                payment: true,
            },
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        return order;
    }
    async findUserOrders(userId) {
        return this.prisma.order.findMany({
            where: { userId },
            include: {
                items: {
                    include: {
                        product: {
                            select: {
                                id: true,
                                name: true,
                                slug: true,
                            },
                        },
                    },
                },
                payment: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async updateStatus(id, updateOrderStatusDto) {
        const order = await this.findOne(id);
        const updateData = {
            status: updateOrderStatusDto.status,
        };
        if (updateOrderStatusDto.adminNotes) {
            updateData.adminNotes = updateOrderStatusDto.adminNotes;
        }
        switch (updateOrderStatusDto.status) {
            case 'SHIPPED':
                updateData.shippedAt = new Date();
                break;
            case 'DELIVERED':
                updateData.deliveredAt = new Date();
                break;
            case 'CANCELLED':
            case 'REFUNDED':
                updateData.cancelledAt = new Date();
                if (updateOrderStatusDto.status === 'CANCELLED') {
                    await this.restoreStock(order);
                }
                break;
        }
        const updatedOrder = await this.prisma.order.update({
            where: { id },
            data: updateData,
            include: {
                items: {
                    include: {
                        product: true,
                    },
                },
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                payment: true,
            },
        });
        return updatedOrder;
    }
    async getOrderStats() {
        const [totalOrders, totalRevenue, pendingOrders, processingOrders] = await Promise.all([
            this.prisma.order.count(),
            this.prisma.order.aggregate({
                where: {
                    paymentStatus: 'PAID',
                },
                _sum: {
                    total: true,
                },
            }),
            this.prisma.order.count({
                where: { status: 'PENDING' },
            }),
            this.prisma.order.count({
                where: { status: 'PROCESSING' },
            }),
        ]);
        return {
            totalOrders,
            totalRevenue: totalRevenue._sum.total || 0,
            pendingOrders,
            processingOrders,
        };
    }
    async generateOrderNumber() {
        const count = await this.prisma.order.count();
        const orderNumber = `ORD-${String(count + 1).padStart(6, '0')}`;
        return orderNumber;
    }
    async restoreStock(order) {
        for (const item of order.items) {
            if (item.product.trackInventory) {
                await this.prisma.product.update({
                    where: { id: item.productId },
                    data: {
                        stock: {
                            increment: item.quantity,
                        },
                    },
                });
            }
        }
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map