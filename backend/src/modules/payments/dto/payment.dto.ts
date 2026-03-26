import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEnum, IsOptional } from 'class-validator';

export class CreatePaymentDto {
  @ApiProperty()
  @IsString()
  orderId: string;

  @ApiProperty({ enum: ['MERCADOPAGO', 'STRIPE', 'PAYPAL'], default: 'MERCADOPAGO' })
  @IsEnum(['MERCADOPAGO', 'STRIPE', 'PAYPAL'])
  @IsOptional()
  provider?: 'MERCADOPAGO' | 'STRIPE' | 'PAYPAL';
}

export class MercadoPagoWebhookDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  action: string;

  @ApiProperty()
  type: string;

  @ApiProperty()
  data: {
    id: string;
  };
}

export class UpdatePaymentStatusDto {
  @ApiProperty({ enum: ['PENDING', 'PROCESSING', 'PAID', 'FAILED', 'REFUNDED', 'CANCELLED'] })
  @IsEnum(['PENDING', 'PROCESSING', 'PAID', 'FAILED', 'REFUNDED', 'CANCELLED'])
  status: 'PENDING' | 'PROCESSING' | 'PAID' | 'FAILED' | 'REFUNDED' | 'CANCELLED';
}
