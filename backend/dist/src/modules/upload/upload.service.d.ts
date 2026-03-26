import { PrismaService } from '../../common/prisma/prisma.service';
export declare class UploadService {
    private prisma;
    private readonly uploadPath;
    private readonly allowedImageTypes;
    private readonly maxFileSize;
    constructor(prisma: PrismaService);
    uploadImage(file: Express.Multer.File, folderId?: string): Promise<string>;
    uploadMultipleImages(files: Express.Multer.File[], folderId?: string): Promise<string[]>;
    validateImageFile(file: Express.Multer.File): boolean;
}
