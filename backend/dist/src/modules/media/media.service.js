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
exports.MediaService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
const fs = require("fs");
const path = require("path");
let MediaService = class MediaService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async upload(uploadMediaDto, userId) {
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
    async findAll(query) {
        const where = {};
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
    async findOne(id) {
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
            throw new common_1.NotFoundException(`Media file with id "${id}" not found`);
        }
        return media;
    }
    async update(id, updateMediaDto) {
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
    async remove(id) {
        const media = await this.findOne(id);
        try {
            const filePath = path.join(process.cwd(), 'public', media.path);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }
        catch (error) {
            console.error('Error deleting file:', error);
        }
        await this.prisma.mediaFile.delete({
            where: { id },
        });
        return { message: 'Media file deleted successfully' };
    }
};
exports.MediaService = MediaService;
exports.MediaService = MediaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MediaService);
//# sourceMappingURL=media.service.js.map