import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { PrismaService } from '@/common/prisma/prisma.service';
import { AdminGuard } from '../auth/guards/admin.guard';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService, PrismaService, AdminGuard],
  exports: [ProductsService],
})
export class ProductsModule {}
