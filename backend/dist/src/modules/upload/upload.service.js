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
exports.UploadService = void 0;
const common_1 = require("@nestjs/common");
const path_1 = require("path");
const promises_1 = require("fs/promises");
const fs_1 = require("fs");
const path_2 = require("path");
const prisma_service_1 = require("../../common/prisma/prisma.service");
const sharp = require("sharp");
let UploadService = class UploadService {
    constructor(prisma) {
        this.prisma = prisma;
        this.uploadPath = (0, path_2.join)(process.cwd(), 'public', 'uploads');
        this.allowedImageTypes = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
        this.maxFileSize = 5 * 1024 * 1024;
    }
    async uploadImage(file, folderId) {
        const ext = (0, path_1.extname)(file.originalname).toLowerCase();
        if (!this.allowedImageTypes.includes(ext)) {
            throw new common_1.BadRequestException(`Invalid file type. Allowed types: ${this.allowedImageTypes.join(', ')}`);
        }
        if (file.size > this.maxFileSize) {
            throw new common_1.BadRequestException(`File size exceeds maximum allowed size of 5MB`);
        }
        if (!(0, fs_1.existsSync)(this.uploadPath)) {
            await (0, promises_1.mkdir)(this.uploadPath, { recursive: true });
        }
        const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
        const filepath = (0, path_2.join)(this.uploadPath, filename);
        const relativePath = `/uploads/${filename}`;
        await (0, promises_1.writeFile)(filepath, file.buffer);
        let width;
        let height;
        try {
            const metadata = await sharp(file.buffer).metadata();
            width = metadata.width;
            height = metadata.height;
        }
        catch (error) {
            console.error('Error getting image metadata:', error);
        }
        await this.prisma.mediaFile.create({
            data: {
                filename: file.originalname,
                path: relativePath,
                url: relativePath,
                mimeType: file.mimetype,
                size: file.size,
                width,
                height,
                folderId: folderId || null,
            },
        });
        return relativePath;
    }
    async uploadMultipleImages(files, folderId) {
        const uploadPromises = files.map((file) => this.uploadImage(file, folderId));
        return Promise.all(uploadPromises);
    }
    validateImageFile(file) {
        const ext = (0, path_1.extname)(file.originalname).toLowerCase();
        return (this.allowedImageTypes.includes(ext) &&
            file.size <= this.maxFileSize &&
            file.mimetype.startsWith('image/'));
    }
};
exports.UploadService = UploadService;
exports.UploadService = UploadService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UploadService);
//# sourceMappingURL=upload.service.js.map