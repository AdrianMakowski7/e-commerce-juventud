import { PrismaService } from '@/common/prisma/prisma.service';
import { ConfigService } from '@nestjs/config';
import { CreatePaymentDto, UpdatePaymentStatusDto } from './dto/payment.dto';
export declare class PaymentsService {
    private prisma;
    private configService;
    private mercadoPagoClient;
    private preference;
    private payment;
    constructor(prisma: PrismaService, configService: ConfigService);
    createPaymentPreference(createPaymentDto: CreatePaymentDto): Promise<{
        preferenceId: string;
        initPoint: string;
        sandboxInitPoint: string;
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
    }>;
    createMercadoPagoPreference(order: any): Promise<{
        preferenceId: string;
        initPoint: string;
        sandboxInitPoint: string;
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
    }>;
    handleMercadoPagoWebhook(data: any): Promise<{
        message: string;
        status?: undefined;
    } | {
        message: string;
        status: "PENDING" | "PROCESSING" | "REFUNDED" | "PAID" | "FAILED";
    }>;
    getPaymentStatus(orderId: string): Promise<{
        order: {
            id: string;
            total: import("@prisma/client/runtime/library").Decimal;
            status: import(".prisma/client").$Enums.OrderStatus;
            orderNumber: string;
        };
    } & {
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
    }>;
    updatePaymentStatus(paymentId: string, updatePaymentStatusDto: UpdatePaymentStatusDto): Promise<{
        order: {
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
        };
    } & {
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
    }>;
    getAllPayments(page?: number, limit?: number): Promise<{
        data: ({
            order: {
                id: string;
                customerEmail: string;
                customerName: string;
                status: import(".prisma/client").$Enums.OrderStatus;
                orderNumber: string;
            };
        } & {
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
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
}
