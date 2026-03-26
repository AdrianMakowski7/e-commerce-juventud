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
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
const config_1 = require("@nestjs/config");
const mercadopago_1 = require("mercadopago");
let PaymentsService = class PaymentsService {
    constructor(prisma, configService) {
        this.prisma = prisma;
        this.configService = configService;
        const accessToken = this.configService.get('MERCADOPAGO_ACCESS_TOKEN');
        if (accessToken) {
            this.mercadoPagoClient = new mercadopago_1.MercadoPagoConfig({
                accessToken,
            });
            this.preference = new mercadopago_1.Preference(this.mercadoPagoClient);
            this.payment = new mercadopago_1.Payment(this.mercadoPagoClient);
        }
    }
    async createPaymentPreference(createPaymentDto) {
        const { orderId, provider = 'MERCADOPAGO' } = createPaymentDto;
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: {
                items: {
                    include: {
                        product: true,
                    },
                },
                payment: true,
            },
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        if (order.payment) {
            throw new common_1.BadRequestException('Order already has a payment');
        }
        if (provider === 'MERCADOPAGO') {
            return this.createMercadoPagoPreference(order);
        }
        throw new common_1.BadRequestException('Payment provider not supported');
    }
    async createMercadoPagoPreference(order) {
        if (!this.mercadoPagoClient) {
            throw new common_1.BadRequestException('MercadoPago is not configured');
        }
        const items = order.items.map((item) => ({
            title: item.productName,
            quantity: item.quantity,
            unit_price: Number(item.unitPrice),
            currency_id: 'ARS',
        }));
        const baseUrl = this.configService.get('FRONTEND_URL') || 'http://localhost:3000';
        try {
            const preferenceData = {
                items,
                back_urls: {
                    success: `${baseUrl}/orders/${order.id}/success`,
                    failure: `${baseUrl}/orders/${order.id}/failure`,
                    pending: `${baseUrl}/orders/${order.id}/pending`,
                },
                auto_return: 'approved',
                notification_url: `${this.configService.get('BACKEND_URL')}/payments/webhook`,
                external_reference: order.id,
                metadata: {
                    order_id: order.id,
                    order_number: order.orderNumber,
                },
                payer: {
                    email: order.customerEmail,
                    name: order.customerName,
                    phone: {
                        number: order.customerPhone || '',
                    },
                },
            };
            const preference = await this.preference.create({ body: preferenceData });
            const payment = await this.prisma.payment.create({
                data: {
                    orderId: order.id,
                    provider: 'MERCADOPAGO',
                    preferenceId: preference.id,
                    amount: order.total,
                    currency: 'ARS',
                    status: 'PENDING',
                },
            });
            return {
                preferenceId: preference.id,
                initPoint: preference.init_point,
                sandboxInitPoint: preference.sandbox_init_point,
                payment,
            };
        }
        catch (error) {
            throw new common_1.BadRequestException(`Failed to create MercadoPago preference: ${error.message}`);
        }
    }
    async handleMercadoPagoWebhook(data) {
        if (data.type !== 'payment') {
            return { message: 'Not a payment notification' };
        }
        try {
            const paymentInfo = await this.payment.get({ id: data.data.id });
            if (!paymentInfo) {
                throw new common_1.NotFoundException('Payment not found in MercadoPago');
            }
            const orderId = paymentInfo.external_reference;
            if (!orderId) {
                throw new common_1.BadRequestException('No order reference in payment');
            }
            const payment = await this.prisma.payment.findUnique({
                where: { orderId },
                include: {
                    order: {
                        include: {
                            items: true
                        }
                    }
                },
            });
            if (!payment) {
                throw new common_1.NotFoundException('Payment not found in database');
            }
            let paymentStatus = 'PENDING';
            let orderStatus = 'PENDING';
            switch (paymentInfo.status) {
                case 'approved':
                    paymentStatus = 'PAID';
                    orderStatus = 'PROCESSING';
                    break;
                case 'pending':
                case 'in_process':
                    paymentStatus = 'PROCESSING';
                    orderStatus = 'PENDING';
                    break;
                case 'rejected':
                case 'cancelled':
                    paymentStatus = 'FAILED';
                    orderStatus = 'CANCELLED';
                    break;
                case 'refunded':
                case 'charged_back':
                    paymentStatus = 'REFUNDED';
                    orderStatus = 'REFUNDED';
                    break;
            }
            await this.prisma.payment.update({
                where: { id: payment.id },
                data: {
                    providerPaymentId: String(paymentInfo.id),
                    status: paymentStatus,
                    paymentMethod: paymentInfo.payment_type_id,
                    paymentDetails: paymentInfo,
                    paidAt: paymentStatus === 'PAID' ? new Date() : null,
                },
            });
            await this.prisma.order.update({
                where: { id: orderId },
                data: {
                    paymentStatus,
                    status: orderStatus,
                    paidAt: paymentStatus === 'PAID' ? new Date() : null,
                },
            });
            if (paymentStatus === 'PAID') {
                for (const item of payment.order.items) {
                    await this.prisma.product.update({
                        where: { id: item.productId },
                        data: {
                            sales: {
                                increment: item.quantity,
                            },
                        },
                    });
                }
            }
            return { message: 'Webhook processed successfully', status: paymentStatus };
        }
        catch (error) {
            console.error('Error processing webhook:', error);
            throw error;
        }
    }
    async getPaymentStatus(orderId) {
        const payment = await this.prisma.payment.findUnique({
            where: { orderId },
            include: {
                order: {
                    select: {
                        id: true,
                        orderNumber: true,
                        status: true,
                        total: true,
                    },
                },
            },
        });
        if (!payment) {
            throw new common_1.NotFoundException('Payment not found');
        }
        return payment;
    }
    async updatePaymentStatus(paymentId, updatePaymentStatusDto) {
        const payment = await this.prisma.payment.findUnique({
            where: { id: paymentId },
            include: { order: true },
        });
        if (!payment) {
            throw new common_1.NotFoundException('Payment not found');
        }
        const updatedPayment = await this.prisma.payment.update({
            where: { id: paymentId },
            data: {
                status: updatePaymentStatusDto.status,
                paidAt: updatePaymentStatusDto.status === 'PAID' ? new Date() : null,
            },
            include: {
                order: true,
            },
        });
        let orderStatus = payment.order.status;
        if (updatePaymentStatusDto.status === 'PAID') {
            orderStatus = 'PROCESSING';
        }
        else if (updatePaymentStatusDto.status === 'FAILED' || updatePaymentStatusDto.status === 'CANCELLED') {
            orderStatus = 'CANCELLED';
        }
        else if (updatePaymentStatusDto.status === 'REFUNDED') {
            orderStatus = 'REFUNDED';
        }
        await this.prisma.order.update({
            where: { id: payment.orderId },
            data: {
                paymentStatus: updatePaymentStatusDto.status,
                status: orderStatus,
                paidAt: updatePaymentStatusDto.status === 'PAID' ? new Date() : null,
            },
        });
        return updatedPayment;
    }
    async getAllPayments(page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [payments, total] = await Promise.all([
            this.prisma.payment.findMany({
                include: {
                    order: {
                        select: {
                            id: true,
                            orderNumber: true,
                            customerName: true,
                            customerEmail: true,
                            status: true,
                        },
                    },
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
            }),
            this.prisma.payment.count(),
        ]);
        return {
            data: payments,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        config_1.ConfigService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map