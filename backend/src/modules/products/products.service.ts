import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '@/common/prisma/prisma.service';
import { CreateProductDto, UpdateProductDto, ProductQueryDto } from './dto/product.dto';
import { Decimal } from '@prisma/client/runtime/library';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    const { images, variants, ...productData } = createProductDto;

    // Verificar que el slug no exista
    const existingProduct = await this.prisma.product.findUnique({
      where: { slug: productData.slug },
    });

    if (existingProduct) {
      throw new BadRequestException('Product with this slug already exists');
    }

    // Si SKU está vacío, establecerlo como undefined para evitar conflictos de unicidad
    if (productData.sku && productData.sku.trim() === '') {
      productData.sku = undefined;
    }

    // Verificar que el SKU no exista si se proporciona
    if (productData.sku) {
      const existingProductBySku = await this.prisma.product.findUnique({
        where: { sku: productData.sku },
      });

      if (existingProductBySku) {
        throw new BadRequestException('Product with this SKU already exists');
      }
    }

    // Si categoryId está vacío, establecerlo como undefined
    const categoryId = productData.categoryId && productData.categoryId.trim() !== ''
      ? productData.categoryId
      : undefined;

    // Crear producto con imágenes y variantes
    const product = await this.prisma.product.create({
      data: {
        ...productData,
        categoryId,
        price: new Decimal(productData.price),
        compareAtPrice: productData.compareAtPrice ? new Decimal(productData.compareAtPrice) : undefined,
        cost: productData.cost ? new Decimal(productData.cost) : undefined,
        weight: productData.weight ? new Decimal(productData.weight) : undefined,
        images: images
          ? {
              create: images.map((img) => ({
                url: img.url,
                alt: img.alt,
                order: img.order,
              })),
            }
          : undefined,
        variants: variants
          ? {
              create: variants.map((variant) => ({
                name: variant.name,
                sku: variant.sku,
                price: variant.price ? new Decimal(variant.price) : undefined,
                stock: variant.stock,
                attributes: variant.attributes,
              })),
            }
          : undefined,
      },
      include: {
        images: true,
        variants: true,
        category: true,
      },
    });

    return product;
  }

  async findAll(query: ProductQueryDto) {
    const {
      categoryId,
      isFeatured,
      isOnSale,
      search,
      minPrice,
      maxPrice,
      page = 1,
      limit = 20,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = query;

    const skip = (page - 1) * limit;

    const where: any = {
      isActive: true,
    };

    if (categoryId) {
      where.categoryId = categoryId;
    }

    if (isFeatured !== undefined) {
      where.isFeatured = isFeatured;
    }

    if (isOnSale !== undefined) {
      where.isOnSale = isOnSale;
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { tags: { has: search } },
      ];
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};
      if (minPrice !== undefined) {
        where.price.gte = new Decimal(minPrice);
      }
      if (maxPrice !== undefined) {
        where.price.lte = new Decimal(maxPrice);
      }
    }

    const [products, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        include: {
          images: {
            orderBy: { order: 'asc' },
          },
          variants: {
            where: { isActive: true },
          },
          category: {
            select: {
              id: true,
              name: true,
              slug: true,
            },
          },
        },
        orderBy: { [sortBy]: sortOrder },
        skip,
        take: limit,
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      data: products,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: {
        images: {
          orderBy: { order: 'asc' },
        },
        variants: {
          where: { isActive: true },
        },
        category: true,
      },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  async findBySlug(slug: string) {
    const product = await this.prisma.product.findUnique({
      where: { slug },
      include: {
        images: {
          orderBy: { order: 'asc' },
        },
        variants: {
          where: { isActive: true },
        },
        category: true,
      },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    // Incrementar vistas
    await this.incrementViews(product.id);

    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    console.log('=== UPDATE PRODUCT SERVICE ===');
    console.log('Product ID:', id);
    console.log('Update DTO:', JSON.stringify(updateProductDto, null, 2));
    console.log('==============================');

    const product = await this.findOne(id);

    const { images, variants, ...updateData } = updateProductDto as any;

    // Si SKU está vacío, establecerlo como null para evitar conflictos de unicidad
    if (updateData.sku !== undefined && (!updateData.sku || updateData.sku.trim() === '')) {
      updateData.sku = null;
    }

    // Verificar que el SKU no exista si se proporciona y es diferente al actual
    if (updateData.sku && updateData.sku !== product.sku) {
      const existingProductBySku = await this.prisma.product.findUnique({
        where: { sku: updateData.sku },
      });

      if (existingProductBySku && existingProductBySku.id !== id) {
        throw new BadRequestException('Product with this SKU already exists');
      }
    }

    // Convertir números a Decimal si es necesario
    if (updateData.price !== undefined && updateData.price !== null) {
      updateData.price = new Decimal(updateData.price);
    }
    if (updateData.compareAtPrice !== undefined) {
      updateData.compareAtPrice = updateData.compareAtPrice && updateData.compareAtPrice > 0
        ? new Decimal(updateData.compareAtPrice)
        : null;
    }
    if (updateData.cost !== undefined) {
      updateData.cost = updateData.cost && updateData.cost > 0
        ? new Decimal(updateData.cost)
        : null;
    }
    if (updateData.weight !== undefined) {
      updateData.weight = updateData.weight && updateData.weight > 0
        ? new Decimal(updateData.weight)
        : null;
    }

    // Si categoryId está vacío, establecerlo como null
    if (updateData.categoryId !== undefined && (!updateData.categoryId || updateData.categoryId.trim() === '')) {
      updateData.categoryId = null;
    }

    // Preparar actualización de imágenes si se proporcionan
    if (images !== undefined) {
      // Eliminar todas las imágenes existentes
      await this.prisma.productImage.deleteMany({
        where: { productId: id },
      });

      // Crear nuevas imágenes
      if (images && images.length > 0) {
        updateData.images = {
          create: images.map((img: any) => ({
            url: img.url,
            alt: img.alt,
            order: img.order,
          })),
        };
      }
    }

    // Preparar actualización de variantes si se proporcionan
    if (variants !== undefined) {
      // Eliminar todas las variantes existentes
      await this.prisma.productVariant.deleteMany({
        where: { productId: id },
      });

      // Crear nuevas variantes
      if (variants && variants.length > 0) {
        updateData.variants = {
          create: variants.map((variant: any) => ({
            name: variant.name,
            sku: variant.sku,
            price: variant.price ? new Decimal(variant.price) : undefined,
            stock: variant.stock,
            attributes: variant.attributes,
            isActive: variant.isActive !== undefined ? variant.isActive : true,
          })),
        };
      }
    }

    const updatedProduct = await this.prisma.product.update({
      where: { id },
      data: updateData,
      include: {
        images: {
          orderBy: { order: 'asc' },
        },
        variants: true,
        category: true,
      },
    });

    return updatedProduct;
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.product.delete({
      where: { id },
    });

    return { message: 'Product deleted successfully' };
  }

  async incrementViews(productId: string) {
    await this.prisma.product.update({
      where: { id: productId },
      data: {
        views: {
          increment: 1,
        },
      },
    });
  }

  async incrementSales(productId: string, quantity: number) {
    await this.prisma.product.update({
      where: { id: productId },
      data: {
        sales: {
          increment: quantity,
        },
      },
    });
  }

  async updateStock(productId: string, quantity: number) {
    const product = await this.findOne(productId);

    if (!product.trackInventory) {
      return;
    }

    const newStock = product.stock - quantity;

    if (newStock < 0) {
      throw new BadRequestException('Insufficient stock');
    }

    await this.prisma.product.update({
      where: { id: productId },
      data: {
        stock: newStock,
      },
    });
  }

  async getFeatured(limit: number = 10) {
    return this.prisma.product.findMany({
      where: {
        isActive: true,
        isFeatured: true,
      },
      include: {
        images: {
          orderBy: { order: 'asc' },
          take: 1,
        },
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
      orderBy: {
        sales: 'desc',
      },
      take: limit,
    });
  }

  async getBestSellers(limit: number = 10) {
    return this.prisma.product.findMany({
      where: {
        isActive: true,
      },
      include: {
        images: {
          orderBy: { order: 'asc' },
          take: 1,
        },
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
      orderBy: {
        sales: 'desc',
      },
      take: limit,
    });
  }

  async getOnSale(limit: number = 20) {
    return this.prisma.product.findMany({
      where: {
        isActive: true,
        isOnSale: true,
      },
      include: {
        images: {
          orderBy: { order: 'asc' },
          take: 1,
        },
        category: {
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
      take: limit,
    });
  }
}
