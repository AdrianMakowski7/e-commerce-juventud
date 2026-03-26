import { Module } from '@nestjs/common';
import { MediaFoldersController } from './media-folders.controller';
import { MediaFoldersService } from './media-folders.service';
import { PrismaService } from '../../common/prisma/prisma.service';

@Module({
  controllers: [MediaFoldersController],
  providers: [MediaFoldersService, PrismaService],
  exports: [MediaFoldersService],
})
export class MediaFoldersModule {}
