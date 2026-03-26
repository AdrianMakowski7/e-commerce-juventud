import { CouponsService } from './coupons.service';
import { CreateCouponDto, UpdateCouponDto, ValidateCouponDto } from './dto/coupon.dto';
export declare class CouponsController {
    private readonly couponsService;
    constructor(couponsService: CouponsService);
    create(createCouponDto: CreateCouponDto): Promise<{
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
    }>;
    findAll(page: number, limit: number, isActive?: string): Promise<{
        coupons: import(".prisma/client").Coupon[];
        total: number;
    }>;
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
    findOne(id: string): Promise<{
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
    }>;
    findByCode(code: string): Promise<{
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
    }>;
    validate(validateDto: ValidateCouponDto): Promise<{
        valid: boolean;
        coupon?: import(".prisma/client").Coupon;
        discount?: number;
        message?: string;
    }>;
    update(id: string, updateCouponDto: UpdateCouponDto): Promise<{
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
    }>;
    remove(id: string): Promise<{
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
    }>;
}
