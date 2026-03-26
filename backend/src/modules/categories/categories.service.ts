import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '@/common/prisma/prisma.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto';

@Injectable()
export class CategoriesService {
  constructor(private prisma: PrismaService) {}

  async create(createCategoryDto: CreateCategoryDto) {
    // Verificar que el slug no exista
    const existingCategory = await this.prisma.productCategory.findUnique({
      where: { slug: createCategoryDto.slug },
    });

    if (existingCategory) {
      throw new BadRequestException('Category with this slug already exists');
    }

    // Si tiene parentId, verificar que la categoría padre exista
    if (createCategoryDto.parentId) {
      const parentCategory = await this.prisma.productCategory.findUnique({
        where: { id: createCategoryDto.parentId },
      });

      if (!parentCategory) {
        throw new NotFoundException('Parent category not found');
      }
    }

    const category = await this.prisma.productCategory.create({
      data: createCategoryDto,
      include: {
        parent: true,
        subcategories: true,
        _count: {
          select: { products: true },
        },
      },
    });

    return category;
  }

  async findAll() {
    return this.prisma.productCategory.findMany({
      where: { isActive: true },
      include: {
        parent: true,
        subcategories: {
          where: { isActive: true },
          orderBy: { order: 'asc' },
        },
        _count: {
          select: { products: true },
        },
      },
      orderBy: { order: 'asc' },
    });
  }

  async findAllAdmin() {
    return this.prisma.productCategory.findMany({
      include: {
        parent: true,
        subcategories: {
          orderBy: { order: 'asc' },
        },
        _count: {
          select: { products: true },
        },
      },
      orderBy: { order: 'asc' },
    });
  }

  async findOne(id: string) {
    const category = await this.prisma.productCategory.findUnique({
      where: { id },
      include: {
        parent: true,
        subcategories: {
          where: { isActive: true },
          orderBy: { order: 'asc' },
        },
        _count: {
          select: { products: true },
        },
      },
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  async findBySlug(slug: string) {
    const category = await this.prisma.productCategory.findUnique({
      where: { slug },
      include: {
        parent: true,
        subcategories: {
          where: { isActive: true },
          orderBy: { order: 'asc' },
        },
        _count: {
          select: { products: true },
        },
      },
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto) {
    await this.findOne(id);

    // Si se está actualizando el parentId, verificar que no se cree un ciclo
    if (updateCategoryDto.parentId) {
      if (updateCategoryDto.parentId === id) {
        throw new BadRequestException('A category cannot be its own parent');
      }

      // Verificar que la categoría padre exista
      const parentCategory = await this.prisma.productCategory.findUnique({
        where: { id: updateCategoryDto.parentId },
      });

      if (!parentCategory) {
        throw new NotFoundException('Parent category not found');
      }

      // Verificar que la categoría padre no sea una subcategoría de esta categoría
      const isDescendant = await this.isDescendant(updateCategoryDto.parentId, id);
      if (isDescendant) {
        throw new BadRequestException('Cannot set a descendant category as parent');
      }
    }

    const category = await this.prisma.productCategory.update({
      where: { id },
      data: updateCategoryDto,
      include: {
        parent: true,
        subcategories: true,
        _count: {
          select: { products: true },
        },
      },
    });

    return category;
  }

  async remove(id: string) {
    const category = await this.findOne(id);

    // Verificar si tiene productos asociados
    if (category._count.products > 0) {
      throw new BadRequestException('Cannot delete category with associated products');
    }

    // Verificar si tiene subcategorías
    if (category.subcategories.length > 0) {
      throw new BadRequestException('Cannot delete category with subcategories');
    }

    await this.prisma.productCategory.delete({
      where: { id },
    });

    return { message: 'Category deleted successfully' };
  }

  async getTopLevel() {
    return this.prisma.productCategory.findMany({
      where: {
        isActive: true,
        parentId: null,
      },
      include: {
        subcategories: {
          where: { isActive: true },
          orderBy: { order: 'asc' },
        },
        _count: {
          select: { products: true },
        },
      },
      orderBy: { order: 'asc' },
    });
  }

  async getHierarchy() {
    const topLevelCategories = await this.prisma.productCategory.findMany({
      where: {
        isActive: true,
        parentId: null,
      },
      include: {
        subcategories: {
          where: { isActive: true },
          include: {
            subcategories: {
              where: { isActive: true },
              orderBy: { order: 'asc' },
            },
            _count: {
              select: { products: true },
            },
          },
          orderBy: { order: 'asc' },
        },
        _count: {
          select: { products: true },
        },
      },
      orderBy: { order: 'asc' },
    });

    return topLevelCategories;
  }

  // Método auxiliar para verificar si una categoría es descendiente de otra
  private async isDescendant(categoryId: string, ancestorId: string): Promise<boolean> {
    const category = await this.prisma.productCategory.findUnique({
      where: { id: categoryId },
      select: { parentId: true },
    });

    if (!category || !category.parentId) {
      return false;
    }

    if (category.parentId === ancestorId) {
      return true;
    }

    return this.isDescendant(category.parentId, ancestorId);
  }
}
