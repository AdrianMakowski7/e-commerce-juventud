import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { StatisticsService } from './statistics.service';
import { DateRangeDto, StatsPeriodDto } from './dto/statistics.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';

@ApiTags('statistics')
@Controller('statistics')
@UseGuards(JwtAuthGuard, AdminGuard)
@ApiBearerAuth()
export class StatisticsController {
  constructor(private readonly statisticsService: StatisticsService) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Get dashboard statistics overview (Admin only)' })
  getDashboardStats() {
    return this.statisticsService.getDashboardStats();
  }

  @Get('sales')
  @ApiOperation({ summary: 'Get sales statistics (Admin only)' })
  getSalesStats(@Query() dateRange: DateRangeDto) {
    return this.statisticsService.getSalesStats(dateRange);
  }

  @Get('products/top-selling')
  @ApiOperation({ summary: 'Get top selling products (Admin only)' })
  @ApiQuery({ name: 'limit', required: false })
  getTopSellingProducts(@Query('limit') limit?: number) {
    return this.statisticsService.getTopSellingProducts(limit);
  }

  @Get('products/low-stock')
  @ApiOperation({ summary: 'Get products with low stock (Admin only)' })
  getLowStockProducts() {
    return this.statisticsService.getLowStockProducts();
  }

  @Get('products/:id')
  @ApiOperation({ summary: 'Get statistics for specific product (Admin only)' })
  getProductStats(@Param('id') id: string) {
    return this.statisticsService.getProductStats(id);
  }

  @Get('categories')
  @ApiOperation({ summary: 'Get statistics by category (Admin only)' })
  getCategoryStats() {
    return this.statisticsService.getCategoryStats();
  }

  @Get('revenue')
  @ApiOperation({ summary: 'Get revenue by period (Admin only)' })
  getRevenueByPeriod(@Query() query: StatsPeriodDto) {
    return this.statisticsService.getRevenueByPeriod(query.period);
  }

  @Get('customers')
  @ApiOperation({ summary: 'Get customer statistics (Admin only)' })
  getCustomerStats() {
    return this.statisticsService.getCustomerStats();
  }

  @Get('orders/status-distribution')
  @ApiOperation({ summary: 'Get order status distribution (Admin only)' })
  getOrderStatusDistribution() {
    return this.statisticsService.getOrderStatusDistribution();
  }
}
