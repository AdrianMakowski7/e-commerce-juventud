"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
const library_1 = require("@prisma/client/runtime/library");
let ProductsService = class ProductsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createProductDto) {
        const { images, variants, ...productData } = createProductDto;
        const existingProduct = await this.prisma.product.findUnique({
            where: { slug: productData.slug },
        });
        if (existingProduct) {
            throw new common_1.BadRequestException('Product with this slug already exists');
        }
        if (productData.sku && productData.sku.trim() === '') {
            productData.sku = undefined;
        }
        if (productData.sku) {
            const existingProductBySku = await this.prisma.product.findUnique({
                where: { sku: productData.sku },
            });
            if (existingProductBySku) {
                throw new common_1.BadRequestException('Product with this SKU already exists');
            }
        }
        const categoryId = productData.categoryId && productData.categoryId.trim() !== ''
            ? productData.categoryId
            : undefined;
        const product = await this.prisma.product.create({
            data: {
                ...productData,
                categoryId,
                price: new library_1.Decimal(productData.price),
                compareAtPrice: productData.compareAtPrice ? new library_1.Decimal(productData.compareAtPrice) : undefined,
                cost: productData.cost ? new library_1.Decimal(productData.cost) : undefined,
                weight: productData.weight ? new library_1.Decimal(productData.weight) : undefined,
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
                            price: variant.price ? new library_1.Decimal(variant.price) : undefined,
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
    async findAll(query) {
        const { categoryId, isFeatured, isOnSale, search, minPrice, maxPrice, page = 1, limit = 20, sortBy = 'createdAt', sortOrder = 'desc', } = query;
        const skip = (page - 1) * limit;
        const where = {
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
                where.price.gte = new library_1.Decimal(minPrice);
            }
            if (maxPrice !== undefined) {
                where.price.lte = new library_1.Decimal(maxPrice);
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
    async findOne(id) {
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
            throw new common_1.NotFoundException('Product not found');
        }
        return product;
    }
    async findBySlug(slug) {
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
            throw new common_1.NotFoundException('Product not found');
        }
        await this.incrementViews(product.id);
        return product;
    }
    async update(id, updateProductDto) {
        console.log('=== UPDATE PRODUCT SERVICE ===');
        console.log('Product ID:', id);
        console.log('Update DTO:', JSON.stringify(updateProductDto, null, 2));
        console.log('==============================');
        const product = await this.findOne(id);
        const { images, variants, ...updateData } = updateProductDto;
        if (updateData.sku !== undefined && (!updateData.sku || updateData.sku.trim() === '')) {
            updateData.sku = null;
        }
        if (updateData.sku && updateData.sku !== product.sku) {
            const existingProductBySku = await this.prisma.product.findUnique({
                where: { sku: updateData.sku },
            });
            if (existingProductBySku && existingProductBySku.id !== id) {
                throw new common_1.BadRequestException('Product with this SKU already exists');
            }
        }
        if (updateData.price !== undefined && updateData.price !== null) {
            updateData.price = new library_1.Decimal(updateData.price);
        }
        if (updateData.compareAtPrice !== undefined) {
            updateData.compareAtPrice = updateData.compareAtPrice && updateData.compareAtPrice > 0
                ? new library_1.Decimal(updateData.compareAtPrice)
                : null;
        }
        if (updateData.cost !== undefined) {
            updateData.cost = updateData.cost && updateData.cost > 0
                ? new library_1.Decimal(updateData.cost)
                : null;
        }
        if (updateData.weight !== undefined) {
            updateData.weight = updateData.weight && updateData.weight > 0
                ? new library_1.Decimal(updateData.weight)
                : null;
        }
        if (updateData.categoryId !== undefined && (!updateData.categoryId || updateData.categoryId.trim() === '')) {
            updateData.categoryId = null;
        }
        if (images !== undefined) {
            await this.prisma.productImage.deleteMany({
                where: { productId: id },
            });
            if (images && images.length > 0) {
                updateData.images = {
                    create: images.map((img) => ({
                        url: img.url,
                        alt: img.alt,
                        order: img.order,
                    })),
                };
            }
        }
        if (variants !== undefined) {
            await this.prisma.productVariant.deleteMany({
                where: { productId: id },
            });
            if (variants && variants.length > 0) {
                updateData.variants = {
                    create: variants.map((variant) => ({
                        name: variant.name,
                        sku: variant.sku,
                        price: variant.price ? new library_1.Decimal(variant.price) : undefined,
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
    async remove(id) {
        await this.findOne(id);
        await this.prisma.product.delete({
            where: { id },
        });
        return { message: 'Product deleted successfully' };
    }
    async incrementViews(productId) {
        await this.prisma.product.update({
            where: { id: productId },
            data: {
                views: {
                    increment: 1,
                },
            },
        });
    }
    async incrementSales(productId, quantity) {
        await this.prisma.product.update({
            where: { id: productId },
            data: {
                sales: {
                    increment: quantity,
                },
            },
        });
    }
    async updateStock(productId, quantity) {
        const product = await this.findOne(productId);
        if (!product.trackInventory) {
            return;
        }
        const newStock = product.stock - quantity;
        if (newStock < 0) {
            throw new common_1.BadRequestException('Insufficient stock');
        }
        await this.prisma.product.update({
            where: { id: productId },
            data: {
                stock: newStock,
            },
        });
    }
    async getFeatured(limit = 10) {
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
    async getBestSellers(limit = 10) {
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
    async getOnSale(limit = 20) {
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
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProductsService);
//# sourceMappingURL=products.service.js.map