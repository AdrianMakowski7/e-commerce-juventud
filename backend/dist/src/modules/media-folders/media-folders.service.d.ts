import { PrismaService } from '../../common/prisma/prisma.service';
import { CreateFolderDto } from './dto/create-folder.dto';
import { UpdateFolderDto } from './dto/update-folder.dto';
export declare class MediaFoldersService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<({
        _count: {
            subfolders: number;
            files: number;
        };
        parent: {
            id: string;
            name: string;
            slug: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        parentId: string | null;
    })[]>;
    findOne(id: string): Promise<{
        _count: {
            subfolders: number;
            files: number;
        };
        parent: {
            id: string;
            name: string;
            slug: string;
        };
        subfolders: {
            id: string;
            name: string;
            _count: {
                files: number;
            };
            description: string;
            slug: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        parentId: string | null;
    }>;
    findBySlug(slug: string): Promise<{
        _count: {
            subfolders: number;
            files: number;
        };
        parent: {
            id: string;
            name: string;
            slug: string;
        };
        subfolders: {
            id: string;
            name: string;
            _count: {
                files: number;
            };
            description: string;
            slug: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        parentId: string | null;
    }>;
    getFilesInFolder(id: string, page?: number, limit?: number): Promise<{
        data: ({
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
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    create(createFolderDto: CreateFolderDto): Promise<{
        parent: {
            id: string;
            name: string;
            slug: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        parentId: string | null;
    }>;
    update(id: string, updateFolderDto: UpdateFolderDto): Promise<{
        parent: {
            id: string;
            name: string;
            slug: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        parentId: string | null;
    }>;
    delete(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        parentId: string | null;
    }>;
    private wouldCreateCircularReference;
}
