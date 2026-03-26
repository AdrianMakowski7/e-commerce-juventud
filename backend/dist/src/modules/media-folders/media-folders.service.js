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
exports.MediaFoldersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
let MediaFoldersService = class MediaFoldersService {
    constructor(prisma) {
        this.prisma = prisma;
    }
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
    async findOne(id) {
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
            throw new common_1.NotFoundException(`Folder with ID ${id} not found`);
        }
        return folder;
    }
    async findBySlug(slug) {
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
            throw new common_1.NotFoundException(`Folder with slug ${slug} not found`);
        }
        return folder;
    }
    async getFilesInFolder(id, page = 1, limit = 20) {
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
    async create(createFolderDto) {
        const { name, slug, description, parentId } = createFolderDto;
        const existingFolder = await this.prisma.mediaFolder.findUnique({
            where: { slug },
        });
        if (existingFolder) {
            throw new common_1.BadRequestException(`Folder with slug "${slug}" already exists`);
        }
        if (parentId) {
            const parent = await this.prisma.mediaFolder.findUnique({
                where: { id: parentId },
            });
            if (!parent) {
                throw new common_1.NotFoundException(`Parent folder with ID ${parentId} not found`);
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
    async update(id, updateFolderDto) {
        const folder = await this.prisma.mediaFolder.findUnique({
            where: { id },
        });
        if (!folder) {
            throw new common_1.NotFoundException(`Folder with ID ${id} not found`);
        }
        const { name, slug, description, parentId } = updateFolderDto;
        if (slug && slug !== folder.slug) {
            const existingFolder = await this.prisma.mediaFolder.findUnique({
                where: { slug },
            });
            if (existingFolder) {
                throw new common_1.BadRequestException(`Folder with slug "${slug}" already exists`);
            }
        }
        if (parentId) {
            if (parentId === id) {
                throw new common_1.BadRequestException('A folder cannot be its own parent');
            }
            const parent = await this.prisma.mediaFolder.findUnique({
                where: { id: parentId },
            });
            if (!parent) {
                throw new common_1.NotFoundException(`Parent folder with ID ${parentId} not found`);
            }
            const isCircular = await this.wouldCreateCircularReference(id, parentId);
            if (isCircular) {
                throw new common_1.BadRequestException('Cannot move folder: would create circular reference');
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
    async delete(id) {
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
            throw new common_1.NotFoundException(`Folder with ID ${id} not found`);
        }
        if (folder._count.files > 0) {
            throw new common_1.BadRequestException(`Cannot delete folder: contains ${folder._count.files} file(s). Move or delete files first.`);
        }
        if (folder._count.subfolders > 0) {
            throw new common_1.BadRequestException(`Cannot delete folder: contains ${folder._count.subfolders} subfolder(s). Move or delete subfolders first.`);
        }
        return this.prisma.mediaFolder.delete({
            where: { id },
        });
    }
    async wouldCreateCircularReference(folderId, newParentId) {
        let currentParentId = newParentId;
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
};
exports.MediaFoldersService = MediaFoldersService;
exports.MediaFoldersService = MediaFoldersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MediaFoldersService);
//# sourceMappingURL=media-folders.service.js.map