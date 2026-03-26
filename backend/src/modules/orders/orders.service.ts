import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '@/common/prisma/prisma.service';
import { CreateOrderDto, UpdateOrderStatusDto, OrderQueryDto } from './dto/order.dto';
import { Decimal } from '@prisma/client/runtime/library';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string | null, createOrderDto: CreateOrderDto) {
    const { items, shippingAddress, ...orderData } = createOrderDto;

    // Validar que haya items
    if (!items || items.length === 0) {
      throw new BadRequestException('Order must have at least one item');
    }

    // Obtener productos y validar stock
    const productIds = items.map((item) => item.productId);
    const products = await this.prisma.product.findMany({
      where: { id: { in: productIds } },
      include: {
        variants: true,
        images: { take: 1 },
      },
    });

    if (products.length !== productIds.length) {
      throw new BadRequestException('One or more products not found');
    }

    // Validar stock y calcular totales
    let subtotal = new Decimal(0);
    const orderItems = [];

    for (const item of items) {
      const product = products.find((p) => p.id === item.productId);

      if (!product || !product.isActive) {
        throw new BadRequestException(`Product ${product?.name || item.productId} is not available`);
      }

      // Determinar stock y precio
      let availableStock = product.stock;
      let unitPrice = product.price;
      let variantName = null;

      if (item.variantId) {
        const variant = product.variants.find((v) => v.id === item.variantId);
        if (!variant || !variant.isActive) {
          throw new BadRequestException(`Variant not available for product ${product.name}`);
        }
        availableStock = variant.stock;
        unitPrice = variant.price || product.price;
        variantName = variant.name;
      }

      // Validar stock
      if (product.trackInventory && availableStock < item.quantity) {
        throw new BadRequestException(`Insufficient stock for product ${product.name}`);
      }

      const itemSubtotal = unitPrice.mul(item.quantity);
      subtotal = subtotal.add(itemSubtotal);

      orderItems.push({
        productId: product.id,
        productName: product.name,
        productImage: product.images[0]?.url || null,
        variantName,
        quantity: item.quantity,
        unitPrice,
        subtotal: itemSubtotal,
      });
    }

    // Calcular costos de envío (puedes agregar lógica personalizada aquí)
    const shippingCost = new Decimal(0); // Por ahora, envío gratis
    const tax = new Decimal(0); // Puedes calcular impuestos aquí
    const discount = new Decimal(0); // Puedes aplicar descuentos aquí
    const total = subtotal.add(shippingCost).add(tax).sub(discount);

    // Generar número de orden único
    const orderNumber = await this.generateOrderNumber();

    // Crear orden
    const order = await this.prisma.order.create({
      data: {
        orderNumber,
        userId,
        customerEmail: orderData.customerEmail,
        customerName: orderData.customerName,
        customerPhone: orderData.customerPhone,
        shippingAddress: shippingAddress as any,
        subtotal,
        shippingCost,
        tax,
        discount,
        total,
        customerNotes: orderData.customerNotes,
        items: {
          create: orderItems,
        },
      },
      include: {
        items: {
          include: {
            product: {
              include: {
                images: { take: 1 },
              },
            },
          },
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    // Actualizar stock de productos
    for (const item of items) {
      const product = products.find((p) => p.id === item.productId);

      if (product.trackInventory) {
        if (item.variantId) {
          const variant = product.variants.find((v) => v.id === item.variantId);
          await this.prisma.productVariant.update({
            where: { id: variant.id },
            data: {
              stock: {
                decrement: item.quantity,
              },
            },
          });
        } else {
          await this.prisma.product.update({
            where: { id: product.id },
            data: {
              stock: {
                decrement: item.quantity,
              },
            },
          });
        }
      }
    }

    return order;
  }

  async findAll(query: OrderQueryDto) {
    const { status, paymentStatus, search, page = 1, limit = 20 } = query;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (status) {
      where.status = status;
    }

    if (paymentStatus) {
      where.paymentStatus = paymentStatus;
    }

    if (search) {
      where.OR = [
        { orderNumber: { contains: search, mode: 'insensitive' } },
        { customerEmail: { contains: search, mode: 'insensitive' } },
        { customerName: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        where,
        include: {
          items: {
            include: {
              product: {
                select: {
                  id: true,
                  name: true,
                  slug: true,
                },
              },
            },
          },
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          payment: true,
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.order.count({ where }),
    ]);

    return {
      data: orders,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: {
              include: {
                images: { take: 1 },
              },
            },
          },
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        payment: true,
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async findByOrderNumber(orderNumber: string) {
    const order = await this.prisma.order.findUnique({
      where: { orderNumber },
      include: {
        items: {
          include: {
            product: {
              include: {
                images: { take: 1 },
              },
            },
          },
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        payment: true,
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async findUserOrders(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      include: {
        items: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                slug: true,
              },
            },
          },
        },
        payment: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: string, updateOrderStatusDto: UpdateOrderStatusDto) {
    const order = await this.findOne(id);

    const updateData: any = {
      status: updateOrderStatusDto.status,
    };

    if (updateOrderStatusDto.adminNotes) {
      updateData.adminNotes = updateOrderStatusDto.adminNotes;
    }

    // Actualizar timestamps según el estado
    switch (updateOrderStatusDto.status) {
      case 'SHIPPED':
        updateData.shippedAt = new Date();
        break;
      case 'DELIVERED':
        updateData.deliveredAt = new Date();
        break;
      case 'CANCELLED':
      case 'REFUNDED':
        updateData.cancelledAt = new Date();

        // Restaurar stock si se cancela la orden
        if (updateOrderStatusDto.status === 'CANCELLED') {
          await this.restoreStock(order);
        }
        break;
    }

    const updatedOrder = await this.prisma.order.update({
      where: { id },
      data: updateData,
      include: {
        items: {
          include: {
            product: true,
          },
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        payment: true,
      },
    });

    return updatedOrder;
  }

  async getOrderStats() {
    const [totalOrders, totalRevenue, pendingOrders, processingOrders] = await Promise.all([
      this.prisma.order.count(),
      this.prisma.order.aggregate({
        where: {
          paymentStatus: 'PAID',
        },
        _sum: {
          total: true,
        },
      }),
      this.prisma.order.count({
        where: { status: 'PENDING' },
      }),
      this.prisma.order.count({
        where: { status: 'PROCESSING' },
      }),
    ]);

    return {
      totalOrders,
      totalRevenue: totalRevenue._sum.total || 0,
      pendingOrders,
      processingOrders,
    };
  }

  private async generateOrderNumber(): Promise<string> {
    const count = await this.prisma.order.count();
    const orderNumber = `ORD-${String(count + 1).padStart(6, '0')}`;
    return orderNumber;
  }

  private async restoreStock(order: any) {
    for (const item of order.items) {
      if (item.product.trackInventory) {
        await this.prisma.product.update({
          where: { id: item.productId },
          data: {
            stock: {
              increment: item.quantity,
            },
          },
        });
      }
    }
  }
}
