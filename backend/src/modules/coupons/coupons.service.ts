import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '@/common/prisma/prisma.service';
import { CreateCouponDto, UpdateCouponDto, ValidateCouponDto } from './dto/coupon.dto';
import { Coupon, CouponType } from '@prisma/client';

@Injectable()
export class CouponsService {
  constructor(private prisma: PrismaService) {}

  async create(createCouponDto: CreateCouponDto): Promise<Coupon> {
    // Verificar si el código ya existe
    const existing = await this.prisma.coupon.findUnique({
      where: { code: createCouponDto.code.toUpperCase() },
    });

    if (existing) {
      throw new BadRequestException('Coupon code already exists');
    }

    // Validar que el valor del descuento sea razonable
    if (createCouponDto.type === CouponType.PERCENTAGE && createCouponDto.value > 100) {
      throw new BadRequestException('Percentage discount cannot exceed 100%');
    }

    // Validar fechas
    if (createCouponDto.startDate && createCouponDto.endDate) {
      const start = new Date(createCouponDto.startDate);
      const end = new Date(createCouponDto.endDate);
      if (start >= end) {
        throw new BadRequestException('End date must be after start date');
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

  async findAll(params?: {
    skip?: number;
    take?: number;
    isActive?: boolean;
  }): Promise<{ coupons: Coupon[]; total: number }> {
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

  async findOne(id: string): Promise<Coupon> {
    const coupon = await this.prisma.coupon.findUnique({
      where: { id },
      include: {
        _count: {
          select: { orders: true },
        },
      },
    });

    if (!coupon) {
      throw new NotFoundException('Coupon not found');
    }

    return coupon;
  }

  async findByCode(code: string): Promise<Coupon> {
    const coupon = await this.prisma.coupon.findUnique({
      where: { code: code.toUpperCase() },
    });

    if (!coupon) {
      throw new NotFoundException('Coupon not found');
    }

    return coupon;
  }

  async update(id: string, updateCouponDto: UpdateCouponDto): Promise<Coupon> {
    const coupon = await this.findOne(id);

    // Si se cambia el código, verificar que no exista
    if (updateCouponDto.code && updateCouponDto.code !== coupon.code) {
      const existing = await this.prisma.coupon.findUnique({
        where: { code: updateCouponDto.code.toUpperCase() },
      });

      if (existing) {
        throw new BadRequestException('Coupon code already exists');
      }
    }

    // Validar porcentaje
    if (updateCouponDto.type === CouponType.PERCENTAGE && updateCouponDto.value > 100) {
      throw new BadRequestException('Percentage discount cannot exceed 100%');
    }

    // Validar fechas
    if (updateCouponDto.startDate && updateCouponDto.endDate) {
      const start = new Date(updateCouponDto.startDate);
      const end = new Date(updateCouponDto.endDate);
      if (start >= end) {
        throw new BadRequestException('End date must be after start date');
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

  async remove(id: string): Promise<Coupon> {
    await this.findOne(id);

    return this.prisma.coupon.delete({
      where: { id },
    });
  }

  async validateCoupon(validateDto: ValidateCouponDto): Promise<{
    valid: boolean;
    coupon?: Coupon;
    discount?: number;
    message?: string;
  }> {
    const coupon = await this.prisma.coupon.findUnique({
      where: { code: validateDto.code.toUpperCase() },
    });

    if (!coupon) {
      return { valid: false, message: 'Coupon not found' };
    }

    if (!coupon.isActive) {
      return { valid: false, message: 'Coupon is not active' };
    }

    // Verificar fechas
    const now = new Date();
    if (coupon.startDate && now < new Date(coupon.startDate)) {
      return { valid: false, message: 'Coupon is not yet valid' };
    }

    if (coupon.endDate && now > new Date(coupon.endDate)) {
      return { valid: false, message: 'Coupon has expired' };
    }

    // Verificar límite de uso total
    if (coupon.usageLimit && coupon.usageCount >= coupon.usageLimit) {
      return { valid: false, message: 'Coupon usage limit reached' };
    }

    // Verificar compra mínima
    if (coupon.minPurchase && validateDto.subtotal < Number(coupon.minPurchase)) {
      return {
        valid: false,
        message: `Minimum purchase of $${coupon.minPurchase} required`,
      };
    }

    // Verificar límite por usuario si se proporciona userId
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

    // Calcular descuento
    let discount = 0;
    if (coupon.type === CouponType.PERCENTAGE) {
      discount = (validateDto.subtotal * Number(coupon.value)) / 100;
      // Aplicar límite máximo de descuento si existe
      if (coupon.maxDiscount && discount > Number(coupon.maxDiscount)) {
        discount = Number(coupon.maxDiscount);
      }
    } else if (coupon.type === CouponType.FIXED_AMOUNT) {
      discount = Number(coupon.value);
      // El descuento no puede ser mayor al subtotal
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

  async incrementUsageCount(id: string): Promise<Coupon> {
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
}
