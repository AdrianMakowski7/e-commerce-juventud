import { UploadService } from './upload.service';
export declare class UploadController {
    private readonly uploadService;
    constructor(uploadService: UploadService);
    uploadImage(file: Express.Multer.File, folderId?: string): Promise<{
        url: string;
        filename: string;
        size: number;
        mimetype: string;
        folderId: string;
    }>;
    uploadMultipleImages(files: Express.Multer.File[], folderId?: string): Promise<{
        urls: string[];
        count: number;
        folderId: string;
    }>;
}
