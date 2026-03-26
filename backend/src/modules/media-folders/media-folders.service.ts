import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { CreateFolderDto } from './dto/create-folder.dto';
import { UpdateFolderDto } from './dto/update-folder.dto';

@Injectable()
export class MediaFoldersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.mediaFolder.findMany({
      include: {
        _count: {
          select: {
            files: true,
            subfolders: true,
          },
        },
        parent: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
      orderBy: [
        { parentId: 'asc' },
        { name: 'asc' },
      ],
    });
  }

  async findOne(id: string) {
    const folder = await this.prisma.mediaFolder.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            files: true,
            subfolders: true,
          },
        },
        parent: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
        subfolders: {
          select: {
            id: true,
            name: true,
            slug: true,
            description: true,
            _count: {
              select: {
                files: true,
              },
            },
          },
        },
      },
    });

    if (!folder) {
      throw new NotFoundException(`Folder with ID ${id} not found`);
    }

    return folder;
  }

  async findBySlug(slug: string) {
    const folder = await this.prisma.mediaFolder.findUnique({
      where: { slug },
      include: {
        _count: {
          select: {
            files: true,
            subfolders: true,
          },
        },
        parent: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
        subfolders: {
          select: {
            id: true,
            name: true,
            slug: true,
            description: true,
            _count: {
              select: {
                files: true,
              },
            },
          },
        },
      },
    });

    if (!folder) {
      throw new NotFoundException(`Folder with slug ${slug} not found`);
    }

    return folder;
  }

  async getFilesInFolder(id: string, page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    const [files, total] = await Promise.all([
      this.prisma.mediaFile.findMany({
        where: { folderId: id },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          uploadedBy: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      }),
      this.prisma.mediaFile.count({
        where: { folderId: id },
      }),
    ]);

    return {
      data: files,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async create(createFolderDto: CreateFolderDto) {
    const { name, slug, description, parentId } = createFolderDto;

    // Check if slug already exists
    const existingFolder = await this.prisma.mediaFolder.findUnique({
      where: { slug },
    });

    if (existingFolder) {
      throw new BadRequestException(`Folder with slug "${slug}" already exists`);
    }

    // Validate parent exists if provided
    if (parentId) {
      const parent = await this.prisma.mediaFolder.findUnique({
        where: { id: parentId },
      });

      if (!parent) {
        throw new NotFoundException(`Parent folder with ID ${parentId} not found`);
      }
    }

    return this.prisma.mediaFolder.create({
      data: {
        name,
        slug,
        description,
        parentId,
      },
      include: {
        parent: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });
  }

  async update(id: string, updateFolderDto: UpdateFolderDto) {
    // Check if folder exists
    const folder = await this.prisma.mediaFolder.findUnique({
      where: { id },
    });

    if (!folder) {
      throw new NotFoundException(`Folder with ID ${id} not found`);
    }

    const { name, slug, description, parentId } = updateFolderDto;

    // Check if new slug conflicts with existing folder
    if (slug && slug !== folder.slug) {
      const existingFolder = await this.prisma.mediaFolder.findUnique({
        where: { slug },
      });

      if (existingFolder) {
        throw new BadRequestException(`Folder with slug "${slug}" already exists`);
      }
    }

    // Validate parent exists if provided and prevent circular references
    if (parentId) {
      if (parentId === id) {
        throw new BadRequestException('A folder cannot be its own parent');
      }

      const parent = await this.prisma.mediaFolder.findUnique({
        where: { id: parentId },
      });

      if (!parent) {
        throw new NotFoundException(`Parent folder with ID ${parentId} not found`);
      }

      // Check if parentId would create a circular reference
      const isCircular = await this.wouldCreateCircularReference(id, parentId);
      if (isCircular) {
        throw new BadRequestException('Cannot move folder: would create circular reference');
      }
    }

    return this.prisma.mediaFolder.update({
      where: { id },
      data: {
        name,
        slug,
        description,
        parentId,
      },
      include: {
        parent: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });
  }

  async delete(id: string) {
    // Check if folder exists
    const folder = await this.prisma.mediaFolder.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            files: true,
            subfolders: true,
          },
        },
      },
    });

    if (!folder) {
      throw new NotFoundException(`Folder with ID ${id} not found`);
    }

    // Check if folder has files or subfolders
    if (folder._count.files > 0) {
      throw new BadRequestException(
        `Cannot delete folder: contains ${folder._count.files} file(s). Move or delete files first.`,
      );
    }

    if (folder._count.subfolders > 0) {
      throw new BadRequestException(
        `Cannot delete folder: contains ${folder._count.subfolders} subfolder(s). Move or delete subfolders first.`,
      );
    }

    return this.prisma.mediaFolder.delete({
      where: { id },
    });
  }

  private async wouldCreateCircularReference(folderId: string, newParentId: string): Promise<boolean> {
    let currentParentId: string | null = newParentId;

    while (currentParentId) {
      if (currentParentId === folderId) {
        return true;
      }

      const parent = await this.prisma.mediaFolder.findUnique({
        where: { id: currentParentId },
        select: { parentId: true },
      });

      currentParentId = parent?.parentId || null;
    }

    return false;
  }
}
