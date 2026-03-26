import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/common/prisma/prisma.service';
import { CreateContentDto, UpdateContentDto } from './dto/content.dto';

@Injectable()
export class ContentService {
  constructor(private prisma: PrismaService) {}

  async create(createContentDto: CreateContentDto) {
    const content = await this.prisma.pageContent.create({
      data: createContentDto,
    });

    return content;
  }

  async findAll() {
    return this.prisma.pageContent.findMany({
      orderBy: { order: 'asc' },
    });
  }

  async findByPageId(pageId: string) {
    const content = await this.prisma.pageContent.findUnique({
      where: { pageId },
    });

    if (!content) {
      throw new NotFoundException(`Content with pageId "${pageId}" not found`);
    }

    return content;
  }

  async findOne(id: string) {
    const content = await this.prisma.pageContent.findUnique({
      where: { id },
    });

    if (!content) {
      throw new NotFoundException('Content not found');
    }

    return content;
  }

  async update(id: string, updateContentDto: UpdateContentDto) {
    await this.findOne(id);

    const content = await this.prisma.pageContent.update({
      where: { id },
      data: updateContentDto,
    });

    return content;
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.pageContent.delete({
      where: { id },
    });

    return { message: 'Content deleted successfully' };
  }

  // Método para obtener múltiples contenidos por sus pageIds
  async findMany(pageIds: string[]) {
    return this.prisma.pageContent.findMany({
      where: {
        pageId: { in: pageIds },
        isActive: true,
      },
    });
  }
}
