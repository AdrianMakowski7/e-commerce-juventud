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
exports.CouponsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
const client_1 = require("@prisma/client");
let CouponsService = class CouponsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createCouponDto) {
        const existing = await this.prisma.coupon.findUnique({
            where: { code: createCouponDto.code.toUpperCase() },
        });
        if (existing) {
            throw new common_1.BadRequestException('Coupon code already exists');
        }
        if (createCouponDto.type === client_1.CouponType.PERCENTAGE && createCouponDto.value > 100) {
            throw new common_1.BadRequestException('Percentage discount cannot exceed 100%');
        }
        if (createCouponDto.startDate && createCouponDto.endDate) {
            const start = new Date(createCouponDto.startDate);
            const end = new Date(createCouponDto.endDate);
            if (start >= end) {
                throw new common_1.BadRequestException('End date must be after start date');
            }
        }
        return this.prisma.coupon.create({
            data: {
                ...createCouponDto,
                code: createCouponDto.code.toUpperCase(),
                startDate: createCouponDto.startDate ? new Date(createCouponDto.startDate) : undefined,
                endDate: createCouponDto.endDate ? new Date(createCouponDto.endDate) : undefined,
            },
        });
    }
    async findAll(params) {
        const where = params?.isActive !== undefined ? { isActive: params.isActive } : {};
        const [coupons, total] = await Promise.all([
            this.prisma.coupon.findMany({
                where,
                skip: params?.skip || 0,
                take: params?.take || 50,
                orderBy: { createdAt: 'desc' },
                include: {
                    _count: {
                        select: { orders: true },
                    },
                },
            }),
            this.prisma.coupon.count({ where }),
        ]);
        return { coupons, total };
    }
    async findOne(id) {
        const coupon = await this.prisma.coupon.findUnique({
            where: { id },
            include: {
                _count: {
                    select: { orders: true },
                },
            },
        });
        if (!coupon) {
            throw new common_1.NotFoundException('Coupon not found');
        }
        return coupon;
    }
    async findByCode(code) {
        const coupon = await this.prisma.coupon.findUnique({
            where: { code: code.toUpperCase() },
        });
        if (!coupon) {
            throw new common_1.NotFoundException('Coupon not found');
        }
        return coupon;
    }
    async update(id, updateCouponDto) {
        const coupon = await this.findOne(id);
        if (updateCouponDto.code && updateCouponDto.code !== coupon.code) {
            const existing = await this.prisma.coupon.findUnique({
                where: { code: updateCouponDto.code.toUpperCase() },
            });
            if (existing) {
                throw new common_1.BadRequestException('Coupon code already exists');
            }
        }
        if (updateCouponDto.type === client_1.CouponType.PERCENTAGE && updateCouponDto.value > 100) {
            throw new common_1.BadRequestException('Percentage discount cannot exceed 100%');
        }
        if (updateCouponDto.startDate && updateCouponDto.endDate) {
            const start = new Date(updateCouponDto.startDate);
            const end = new Date(updateCouponDto.endDate);
            if (start >= end) {
                throw new common_1.BadRequestException('End date must be after start date');
            }
        }
        return this.prisma.coupon.update({
            where: { id },
            data: {
                ...updateCouponDto,
                code: updateCouponDto.code?.toUpperCase(),
                startDate: updateCouponDto.startDate ? new Date(updateCouponDto.startDate) : undefined,
                endDate: updateCouponDto.endDate ? new Date(updateCouponDto.endDate) : undefined,
            },
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.coupon.delete({
            where: { id },
        });
    }
    async validateCoupon(validateDto) {
        const coupon = await this.prisma.coupon.findUnique({
            where: { code: validateDto.code.toUpperCase() },
        });
        if (!coupon) {
            return { valid: false, message: 'Coupon not found' };
        }
        if (!coupon.isActive) {
            return { valid: false, message: 'Coupon is not active' };
        }
        const now = new Date();
        if (coupon.startDate && now < new Date(coupon.startDate)) {
            return { valid: false, message: 'Coupon is not yet valid' };
        }
        if (coupon.endDate && now > new Date(coupon.endDate)) {
            return { valid: false, message: 'Coupon has expired' };
        }
        if (coupon.usageLimit && coupon.usageCount >= coupon.usageLimit) {
            return { valid: false, message: 'Coupon usage limit reached' };
        }
        if (coupon.minPurchase && validateDto.subtotal < Number(coupon.minPurchase)) {
            return {
                valid: false,
                message: `Minimum purchase of $${coupon.minPurchase} required`,
            };
        }
        if (validateDto.userId && coupon.perUserLimit) {
            const userUsageCount = await this.prisma.order.count({
                where: {
                    userId: validateDto.userId,
                    couponId: coupon.id,
                },
            });
            if (userUsageCount >= coupon.perUserLimit) {
                return { valid: false, message: 'User usage limit reached for this coupon' };
            }
        }
        let discount = 0;
        if (coupon.type === client_1.CouponType.PERCENTAGE) {
            discount = (validateDto.subtotal * Number(coupon.value)) / 100;
            if (coupon.maxDiscount && discount > Number(coupon.maxDiscount)) {
                discount = Number(coupon.maxDiscount);
            }
        }
        else if (coupon.type === client_1.CouponType.FIXED_AMOUNT) {
            discount = Number(coupon.value);
            if (discount > validateDto.subtotal) {
                discount = validateDto.subtotal;
            }
        }
        return {
            valid: true,
            coupon,
            discount,
            message: 'Coupon is valid',
        };
    }
    async incrementUsageCount(id) {
        return this.prisma.coupon.update({
            where: { id },
            data: {
                usageCount: {
                    increment: 1,
                },
            },
        });
    }
    async getStatistics() {
        const [total, active, expired, mostUsed] = await Promise.all([
            this.prisma.coupon.count(),
            this.prisma.coupon.count({ where: { isActive: true } }),
            this.prisma.coupon.count({
                where: {
                    endDate: {
                        lt: new Date(),
                    },
                },
            }),
            this.prisma.coupon.findMany({
                take: 10,
                orderBy: { usageCount: 'desc' },
                include: {
                    _count: {
                        select: { orders: true },
                    },
                },
            }),
        ]);
        return {
            total,
            active,
            expired,
            mostUsed,
        };
    }
};
exports.CouponsService = CouponsService;
exports.CouponsService = CouponsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CouponsService);
//# sourceMappingURL=coupons.service.js.map