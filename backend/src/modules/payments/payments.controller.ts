import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto, MercadoPagoWebhookDto, UpdatePaymentStatusDto } from './dto/payment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';

@ApiTags('payments')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('create-preference')
  @ApiOperation({ summary: 'Create payment preference (MercadoPago)' })
  createPaymentPreference(@Body() createPaymentDto: CreatePaymentDto) {
    return this.paymentsService.createPaymentPreference(createPaymentDto);
  }

  @Post('webhook')
  @ApiOperation({ summary: 'MercadoPago webhook endpoint' })
  handleMercadoPagoWebhook(@Body() webhookData: MercadoPagoWebhookDto) {
    return this.paymentsService.handleMercadoPagoWebhook(webhookData);
  }

  @Get()
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all payments (Admin only)' })
  getAllPayments(@Query('page') page?: number, @Query('limit') limit?: number) {
    return this.paymentsService.getAllPayments(page, limit);
  }

  @Get('order/:orderId')
  @ApiOperation({ summary: 'Get payment status by order ID' })
  getPaymentStatus(@Param('orderId') orderId: string) {
    return this.paymentsService.getPaymentStatus(orderId);
  }

  @Put(':id/status')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update payment status (Admin only)' })
  updatePaymentStatus(
    @Param('id') id: string,
    @Body() updatePaymentStatusDto: UpdatePaymentStatusDto,
  ) {
    return this.paymentsService.updatePaymentStatus(id, updatePaymentStatusDto);
  }
}
