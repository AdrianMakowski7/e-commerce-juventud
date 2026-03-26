import { CouponType } from '@prisma/client';
export declare class CreateCouponDto {
    code: string;
    type: CouponType;
    value: number;
    minPurchase?: number;
    maxDiscount?: number;
    usageLimit?: number;
    perUserLimit?: number;
    startDate?: string;
    endDate?: string;
    description?: string;
    isActive?: boolean;
}
export declare class UpdateCouponDto {
    code?: string;
    type?: CouponType;
    value?: number;
    minPurchase?: number;
    maxDiscount?: number;
    usageLimit?: number;
    perUserLimit?: number;
    startDate?: string;
    endDate?: string;
    description?: string;
    isActive?: boolean;
}
export declare class ValidateCouponDto {
    code: string;
    subtotal: number;
    userId?: string;
}
