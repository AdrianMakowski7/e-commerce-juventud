import {
  Controller,
  Get,
  Put,
  Post,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { SeoService } from './seo.service';
import { UpdateSeoDto } from './dto/seo.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';

@Controller('seo')
export class SeoController {
  constructor(private readonly seoService: SeoService) {}

  @Get()
  async getSeo() {
    return this.seoService.get();
  }

  @Put()
  @UseGuards(JwtAuthGuard, AdminGuard)
  async updateSeo(@Body() updateSeoDto: UpdateSeoDto, @Request() req) {
    return this.seoService.update(updateSeoDto, req.user.sub);
  }

  @Post('reset')
  @UseGuards(JwtAuthGuard, AdminGuard)
  async resetSeo() {
    return this.seoService.reset();
  }
}
