import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ParseIntPipe,
  DefaultValuePipe,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';
import { MediaFoldersService } from './media-folders.service';
import { CreateFolderDto } from './dto/create-folder.dto';
import { UpdateFolderDto } from './dto/update-folder.dto';

@Controller('media-folders')
export class MediaFoldersController {
  constructor(private readonly mediaFoldersService: MediaFoldersService) {}

  @Get()
  findAll() {
    return this.mediaFoldersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.mediaFoldersService.findOne(id);
  }

  @Get('slug/:slug')
  findBySlug(@Param('slug') slug: string) {
    return this.mediaFoldersService.findBySlug(slug);
  }

  @Get(':id/files')
  getFilesInFolder(
    @Param('id') id: string,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
  ) {
    return this.mediaFoldersService.getFilesInFolder(id, page, limit);
  }

  @Post()
  @UseGuards(JwtAuthGuard, AdminGuard)
  create(@Body() createFolderDto: CreateFolderDto) {
    return this.mediaFoldersService.create(createFolderDto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, AdminGuard)
  update(@Param('id') id: string, @Body() updateFolderDto: UpdateFolderDto) {
    return this.mediaFoldersService.update(id, updateFolderDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, AdminGuard)
  delete(@Param('id') id: string) {
    return this.mediaFoldersService.delete(id);
  }
}
