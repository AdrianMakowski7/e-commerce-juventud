import { Module } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CategoriesController } from './categories.controller';
import { PrismaService } from '@/common/prisma/prisma.service';
import { AdminGuard } from '../auth/guards/admin.guard';

@Module({
  controllers: [CategoriesController],
  providers: [CategoriesService, PrismaService, AdminGuard],
  exports: [CategoriesService],
})
export class CategoriesModule {}
