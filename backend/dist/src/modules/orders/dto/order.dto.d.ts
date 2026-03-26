declare class OrderItemDto {
    productId: string;
    variantId?: string;
    quantity: number;
}
declare class ShippingAddressDto {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
}
export declare class CreateOrderDto {
    customerEmail: string;
    customerName: string;
    customerPhone?: string;
    items: OrderItemDto[];
    shippingAddress: ShippingAddressDto;
    customerNotes?: string;
    couponCode?: string;
}
export declare class UpdateOrderStatusDto {
    status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';
    adminNotes?: string;
}
export declare class OrderQueryDto {
    status?: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';
    paymentStatus?: 'PENDING' | 'PROCESSING' | 'PAID' | 'FAILED' | 'REFUNDED' | 'CANCELLED';
    search?: string;
    page?: number;
    limit?: number;
}
export {};
