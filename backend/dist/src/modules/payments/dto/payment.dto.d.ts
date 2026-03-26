export declare class CreatePaymentDto {
    orderId: string;
    provider?: 'MERCADOPAGO' | 'STRIPE' | 'PAYPAL';
}
export declare class MercadoPagoWebhookDto {
    id: string;
    action: string;
    type: string;
    data: {
        id: string;
    };
}
export declare class UpdatePaymentStatusDto {
    status: 'PENDING' | 'PROCESSING' | 'PAID' | 'FAILED' | 'REFUNDED' | 'CANCELLED';
}
