import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '@/common/prisma/prisma.service';
import { ConfigService } from '@nestjs/config';
import { MercadoPagoConfig, Preference, Payment } from 'mercadopago';
import { CreatePaymentDto, UpdatePaymentStatusDto } from './dto/payment.dto';

@Injectable()
export class PaymentsService {
  private mercadoPagoClient: MercadoPagoConfig;
  private preference: Preference;
  private payment: Payment;

  constructor(
    private prisma: PrismaService,
    private configService: ConfigService,
  ) {
    const accessToken = this.configService.get<string>('MERCADOPAGO_ACCESS_TOKEN');

    if (accessToken) {
      this.mercadoPagoClient = new MercadoPagoConfig({
        accessToken,
      });
      this.preference = new Preference(this.mercadoPagoClient);
      this.payment = new Payment(this.mercadoPagoClient);
    }
  }

  async createPaymentPreference(createPaymentDto: CreatePaymentDto) {
    const { orderId, provider = 'MERCADOPAGO' } = createPaymentDto;

    // Obtener orden
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        payment: true,
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (order.payment) {
      throw new BadRequestException('Order already has a payment');
    }

    if (provider === 'MERCADOPAGO') {
      return this.createMercadoPagoPreference(order);
    }

    throw new BadRequestException('Payment provider not supported');
  }

  async createMercadoPagoPreference(order: any) {
    if (!this.mercadoPagoClient) {
      throw new BadRequestException('MercadoPago is not configured');
    }

    // Crear items para MercadoPago
    const items = order.items.map((item) => ({
      title: item.productName,
      quantity: item.quantity,
      unit_price: Number(item.unitPrice),
      currency_id: 'ARS',
    }));

    // URLs de retorno
    const baseUrl = this.configService.get<string>('FRONTEND_URL') || 'http://localhost:3000';

    try {
      const preferenceData = {
        items,
        back_urls: {
          success: `${baseUrl}/orders/${order.id}/success`,
          failure: `${baseUrl}/orders/${order.id}/failure`,
          pending: `${baseUrl}/orders/${order.id}/pending`,
        },
        auto_return: 'approved' as const,
        notification_url: `${this.configService.get<string>('BACKEND_URL')}/payments/webhook`,
        external_reference: order.id,
        metadata: {
          order_id: order.id,
          order_number: order.orderNumber,
        },
        payer: {
          email: order.customerEmail,
          name: order.customerName,
          phone: {
            number: order.customerPhone || '',
          },
        },
      };

      const preference = await this.preference.create({ body: preferenceData });

      // Crear registro de pago
      const payment = await this.prisma.payment.create({
        data: {
          orderId: order.id,
          provider: 'MERCADOPAGO',
          preferenceId: preference.id,
          amount: order.total,
          currency: 'ARS',
          status: 'PENDING',
        },
      });

      return {
        preferenceId: preference.id,
        initPoint: preference.init_point,
        sandboxInitPoint: preference.sandbox_init_point,
        payment,
      };
    } catch (error) {
      throw new BadRequestException(`Failed to create MercadoPago preference: ${error.message}`);
    }
  }

  async handleMercadoPagoWebhook(data: any) {
    if (data.type !== 'payment') {
      return { message: 'Not a payment notification' };
    }

    try {
      // Obtener información del pago desde MercadoPago
      const paymentInfo = await this.payment.get({ id: data.data.id });

      if (!paymentInfo) {
        throw new NotFoundException('Payment not found in MercadoPago');
      }

      const orderId = paymentInfo.external_reference;

      if (!orderId) {
        throw new BadRequestException('No order reference in payment');
      }

      // Obtener pago en la base de datos
      const payment = await this.prisma.payment.findUnique({
        where: { orderId },
        include: {
          order: {
            include: {
              items: true
            }
          }
        },
      });

      if (!payment) {
        throw new NotFoundException('Payment not found in database');
      }

      // Mapear estados de MercadoPago a nuestros estados
      let paymentStatus: 'PENDING' | 'PROCESSING' | 'PAID' | 'FAILED' | 'REFUNDED' | 'CANCELLED' = 'PENDING';
      let orderStatus: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED' = 'PENDING';

      switch (paymentInfo.status) {
        case 'approved':
          paymentStatus = 'PAID';
          orderStatus = 'PROCESSING';
          break;
        case 'pending':
        case 'in_process':
          paymentStatus = 'PROCESSING';
          orderStatus = 'PENDING';
          break;
        case 'rejected':
        case 'cancelled':
          paymentStatus = 'FAILED';
          orderStatus = 'CANCELLED';
          break;
        case 'refunded':
        case 'charged_back':
          paymentStatus = 'REFUNDED';
          orderStatus = 'REFUNDED';
          break;
      }

      // Actualizar pago
      await this.prisma.payment.update({
        where: { id: payment.id },
        data: {
          providerPaymentId: String(paymentInfo.id),
          status: paymentStatus,
          paymentMethod: paymentInfo.payment_type_id,
          paymentDetails: paymentInfo as any,
          paidAt: paymentStatus === 'PAID' ? new Date() : null,
        },
      });

      // Actualizar orden
      await this.prisma.order.update({
        where: { id: orderId },
        data: {
          paymentStatus,
          status: orderStatus,
          paidAt: paymentStatus === 'PAID' ? new Date() : null,
        },
      });

      // Incrementar ventas de productos si el pago fue aprobado
      if (paymentStatus === 'PAID') {
        for (const item of payment.order.items) {
          await this.prisma.product.update({
            where: { id: item.productId },
            data: {
              sales: {
                increment: item.quantity,
              },
            },
          });
        }
      }

      return { message: 'Webhook processed successfully', status: paymentStatus };
    } catch (error) {
      console.error('Error processing webhook:', error);
      throw error;
    }
  }

  async getPaymentStatus(orderId: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { orderId },
      include: {
        order: {
          select: {
            id: true,
            orderNumber: true,
            status: true,
            total: true,
          },
        },
      },
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    return payment;
  }

  async updatePaymentStatus(paymentId: string, updatePaymentStatusDto: UpdatePaymentStatusDto) {
    const payment = await this.prisma.payment.findUnique({
      where: { id: paymentId },
      include: { order: true },
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    const updatedPayment = await this.prisma.payment.update({
      where: { id: paymentId },
      data: {
        status: updatePaymentStatusDto.status,
        paidAt: updatePaymentStatusDto.status === 'PAID' ? new Date() : null,
      },
      include: {
        order: true,
      },
    });

    // Actualizar estado de la orden según el estado del pago
    let orderStatus = payment.order.status;
    if (updatePaymentStatusDto.status === 'PAID') {
      orderStatus = 'PROCESSING';
    } else if (updatePaymentStatusDto.status === 'FAILED' || updatePaymentStatusDto.status === 'CANCELLED') {
      orderStatus = 'CANCELLED';
    } else if (updatePaymentStatusDto.status === 'REFUNDED') {
      orderStatus = 'REFUNDED';
    }

    await this.prisma.order.update({
      where: { id: payment.orderId },
      data: {
        paymentStatus: updatePaymentStatusDto.status,
        status: orderStatus,
        paidAt: updatePaymentStatusDto.status === 'PAID' ? new Date() : null,
      },
    });

    return updatedPayment;
  }

  async getAllPayments(page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    const [payments, total] = await Promise.all([
      this.prisma.payment.findMany({
        include: {
          order: {
            select: {
              id: true,
              orderNumber: true,
              customerName: true,
              customerEmail: true,
              status: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.payment.count(),
    ]);

    return {
      data: payments,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
