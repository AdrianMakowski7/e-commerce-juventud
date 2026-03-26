export declare class UploadMediaDto {
    filename: string;
    path: string;
    url: string;
    mimeType: string;
    size: number;
    width?: number;
    height?: number;
    alt?: string;
    title?: string;
    folderId?: string;
}
export declare class UpdateMediaDto {
    alt?: string;
    title?: string;
    folderId?: string;
}
export declare class MediaQueryDto {
    mimeType?: string;
    search?: string;
    folderId?: string;
}
