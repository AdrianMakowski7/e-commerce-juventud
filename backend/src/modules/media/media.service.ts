import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { UploadMediaDto, UpdateMediaDto, MediaQueryDto } from './dto/media.dto';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class MediaService {
  constructor(private prisma: PrismaService) {}

  async upload(uploadMediaDto: UploadMediaDto, userId?: string) {
    const media = await this.prisma.mediaFile.create({
      data: {
        ...uploadMediaDto,
        uploadedById: userId,
      },
      include: {
        uploadedBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        folder: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });

    return media;
  }

  async findAll(query?: MediaQueryDto) {
    const where: any = {};

    if (query?.mimeType) {
      where.mimeType = {
        startsWith: query.mimeType,
      };
    }

    if (query?.search) {
      where.OR = [
        { filename: { contains: query.search, mode: 'insensitive' } },
        { title: { contains: query.search, mode: 'insensitive' } },
        { alt: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    if (query?.folderId !== undefined) {
      // Si folderId es 'null', buscar archivos sin carpeta
      // Si folderId tiene valor, buscar archivos en esa carpeta
      where.folderId = query.folderId === 'null' ? null : query.folderId;
    }

    const media = await this.prisma.mediaFile.findMany({
      where,
      include: {
        uploadedBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        folder: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return media;
  }

  async findOne(id: string) {
    const media = await this.prisma.mediaFile.findUnique({
      where: { id },
      include: {
        uploadedBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        folder: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });

    if (!media) {
      throw new NotFoundException(`Media file with id "${id}" not found`);
    }

    return media;
  }

  async update(id: string, updateMediaDto: UpdateMediaDto) {
    await this.findOne(id);

    const media = await this.prisma.mediaFile.update({
      where: { id },
      data: updateMediaDto,
      include: {
        uploadedBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        folder: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });

    return media;
  }

  async remove(id: string) {
    const media = await this.findOne(id);

    // Eliminar el archivo físico
    try {
      const filePath = path.join(process.cwd(), 'public', media.path);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch (error) {
      console.error('Error deleting file:', error);
    }

    // Eliminar de la base de datos
    await this.prisma.mediaFile.delete({
      where: { id },
    });

    return { message: 'Media file deleted successfully' };
  }
}
