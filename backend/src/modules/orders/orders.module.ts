import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { PrismaService } from '@/common/prisma/prisma.service';
import { AdminGuard } from '../auth/guards/admin.guard';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, PrismaService, AdminGuard],
  exports: [OrdersService],
})
export class OrdersModule {}
