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
exports.ContentService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
let ContentService = class ContentService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createContentDto) {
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
    async findByPageId(pageId) {
        const content = await this.prisma.pageContent.findUnique({
            where: { pageId },
        });
        if (!content) {
            throw new common_1.NotFoundException(`Content with pageId "${pageId}" not found`);
        }
        return content;
    }
    async findOne(id) {
        const content = await this.prisma.pageContent.findUnique({
            where: { id },
        });
        if (!content) {
            throw new common_1.NotFoundException('Content not found');
        }
        return content;
    }
    async update(id, updateContentDto) {
        await this.findOne(id);
        const content = await this.prisma.pageContent.update({
            where: { id },
            data: updateContentDto,
        });
        return content;
    }
    async remove(id) {
        await this.findOne(id);
        await this.prisma.pageContent.delete({
            where: { id },
        });
        return { message: 'Content deleted successfully' };
    }
    async findMany(pageIds) {
        return this.prisma.pageContent.findMany({
            where: {
                pageId: { in: pageIds },
                isActive: true,
            },
        });
    }
};
exports.ContentService = ContentService;
exports.ContentService = ContentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ContentService);
//# sourceMappingURL=content.service.js.map