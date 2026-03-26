export declare class AddToCartDto {
    productId: string;
    variantId?: string;
    quantity: number;
    sessionId?: string;
}
export declare class UpdateCartItemDto {
    quantity: number;
}
export declare class RemoveFromCartDto {
    cartItemId: string;
}
