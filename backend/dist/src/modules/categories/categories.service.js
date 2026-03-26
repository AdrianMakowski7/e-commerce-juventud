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
exports.CategoriesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
let CategoriesService = class CategoriesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createCategoryDto) {
        const existingCategory = await this.prisma.productCategory.findUnique({
            where: { slug: createCategoryDto.slug },
        });
        if (existingCategory) {
            throw new common_1.BadRequestException('Category with this slug already exists');
        }
        if (createCategoryDto.parentId) {
            const parentCategory = await this.prisma.productCategory.findUnique({
                where: { id: createCategoryDto.parentId },
            });
            if (!parentCategory) {
                throw new common_1.NotFoundException('Parent category not found');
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
    async findOne(id) {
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
            throw new common_1.NotFoundException('Category not found');
        }
        return category;
    }
    async findBySlug(slug) {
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
            throw new common_1.NotFoundException('Category not found');
        }
        return category;
    }
    async update(id, updateCategoryDto) {
        await this.findOne(id);
        if (updateCategoryDto.parentId) {
            if (updateCategoryDto.parentId === id) {
                throw new common_1.BadRequestException('A category cannot be its own parent');
            }
            const parentCategory = await this.prisma.productCategory.findUnique({
                where: { id: updateCategoryDto.parentId },
            });
            if (!parentCategory) {
                throw new common_1.NotFoundException('Parent category not found');
            }
            const isDescendant = await this.isDescendant(updateCategoryDto.parentId, id);
            if (isDescendant) {
                throw new common_1.BadRequestException('Cannot set a descendant category as parent');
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
    async remove(id) {
        const category = await this.findOne(id);
        if (category._count.products > 0) {
            throw new common_1.BadRequestException('Cannot delete category with associated products');
        }
        if (category.subcategories.length > 0) {
            throw new common_1.BadRequestException('Cannot delete category with subcategories');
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
    async isDescendant(categoryId, ancestorId) {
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
};
exports.CategoriesService = CategoriesService;
exports.CategoriesService = CategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CategoriesService);
//# sourceMappingURL=categories.service.js.map