import { PrismaService } from '@/common/prisma/prisma.service';
import { CreateCouponDto, UpdateCouponDto, ValidateCouponDto } from './dto/coupon.dto';
import { Coupon } from '@prisma/client';
export declare class CouponsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createCouponDto: CreateCouponDto): Promise<Coupon>;
    findAll(params?: {
        skip?: number;
        take?: number;
        isActive?: boolean;
    }): Promise<{
        coupons: Coupon[];
        total: number;
    }>;
    findOne(id: string): Promise<Coupon>;
    findByCode(code: string): Promise<Coupon>;
    update(id: string, updateCouponDto: UpdateCouponDto): Promise<Coupon>;
    remove(id: string): Promise<Coupon>;
    validateCoupon(validateDto: ValidateCouponDto): Promise<{
        valid: boolean;
        coupon?: Coupon;
        discount?: number;
        message?: string;
    }>;
    incrementUsageCount(id: string): Promise<Coupon>;
    getStatistics(): Promise<{
        total: number;
        active: number;
        expired: number;
        mostUsed: ({
            _count: {
                orders: number;
            };
        } & {
            id: string;
            type: import(".prisma/client").$Enums.CouponType;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            value: import("@prisma/client/runtime/library").Decimal;
            startDate: Date;
            endDate: Date | null;
            code: string;
            minPurchase: import("@prisma/client/runtime/library").Decimal | null;
            maxDiscount: import("@prisma/client/runtime/library").Decimal | null;
            usageLimit: number | null;
            usageCount: number;
            perUserLimit: number | null;
        })[];
    }>;
}
