import { Module } from '@nestjs/common';
import { StatisticsService } from './statistics.service';
import { StatisticsController } from './statistics.controller';
import { PrismaService } from '@/common/prisma/prisma.service';
import { AdminGuard } from '../auth/guards/admin.guard';

@Module({
  controllers: [StatisticsController],
  providers: [StatisticsService, PrismaService, AdminGuard],
  exports: [StatisticsService],
})
export class StatisticsModule {}
