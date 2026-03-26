import { Module } from '@nestjs/common';
import { UploadService } from './upload.service';
import { UploadController } from './upload.controller';
import { PrismaService } from '@/common/prisma/prisma.service';
import { AdminGuard } from '../auth/guards/admin.guard';

@Module({
  controllers: [UploadController],
  providers: [UploadService, PrismaService, AdminGuard],
  exports: [UploadService],
})
export class UploadModule {}
