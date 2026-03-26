import { PaymentsService } from './payments.service';
import { CreatePaymentDto, MercadoPagoWebhookDto, UpdatePaymentStatusDto } from './dto/payment.dto';
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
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
    handleMercadoPagoWebhook(webhookData: MercadoPagoWebhookDto): Promise<{
        message: string;
        status?: undefined;
    } | {
        message: string;
        status: "PENDING" | "PROCESSING" | "REFUNDED" | "PAID" | "FAILED";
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
    updatePaymentStatus(id: string, updatePaymentStatusDto: UpdatePaymentStatusDto): Promise<{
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
}
