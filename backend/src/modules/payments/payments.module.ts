import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { PrismaService } from '@/common/prisma/prisma.service';
import { AdminGuard } from '../auth/guards/admin.guard';

@Module({
  imports: [ConfigModule],
  controllers: [PaymentsController],
  providers: [PaymentsService, PrismaService, AdminGuard],
  exports: [PaymentsService],
})
export class PaymentsModule {}
