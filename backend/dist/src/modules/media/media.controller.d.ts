import { MediaService } from './media.service';
import { UpdateMediaDto, MediaQueryDto } from './dto/media.dto';
export declare class MediaController {
    private readonly mediaService;
    constructor(mediaService: MediaService);
    uploadFile(file: Express.Multer.File, req: any): Promise<{
        folder: {
            id: string;
            name: string;
            slug: string;
        };
        uploadedBy: {
            id: string;
            name: string;
            email: string;
        };
    } & {
        id: string;
        title: string | null;
        createdAt: Date;
        updatedAt: Date;
        filename: string;
        path: string;
        url: string;
        mimeType: string;
        size: number;
        width: number | null;
        height: number | null;
        alt: string | null;
        folderId: string | null;
        uploadedById: string | null;
    }>;
    findAll(query: MediaQueryDto): Promise<({
        folder: {
            id: string;
            name: string;
            slug: string;
        };
        uploadedBy: {
            id: string;
            name: string;
            email: string;
        };
    } & {
        id: string;
        title: string | null;
        createdAt: Date;
        updatedAt: Date;
        filename: string;
        path: string;
        url: string;
        mimeType: string;
        size: number;
        width: number | null;
        height: number | null;
        alt: string | null;
        folderId: string | null;
        uploadedById: string | null;
    })[]>;
    findOne(id: string): Promise<{
        folder: {
            id: string;
            name: string;
            slug: string;
        };
        uploadedBy: {
            id: string;
            name: string;
            email: string;
        };
    } & {
        id: string;
        title: string | null;
        createdAt: Date;
        updatedAt: Date;
        filename: string;
        path: string;
        url: string;
        mimeType: string;
        size: number;
        width: number | null;
        height: number | null;
        alt: string | null;
        folderId: string | null;
        uploadedById: string | null;
    }>;
    update(id: string, updateMediaDto: UpdateMediaDto): Promise<{
        folder: {
            id: string;
            name: string;
            slug: string;
        };
        uploadedBy: {
            id: string;
            name: string;
            email: string;
        };
    } & {
        id: string;
        title: string | null;
        createdAt: Date;
        updatedAt: Date;
        filename: string;
        path: string;
        url: string;
        mimeType: string;
        size: number;
        width: number | null;
        height: number | null;
        alt: string | null;
        folderId: string | null;
        uploadedById: string | null;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
