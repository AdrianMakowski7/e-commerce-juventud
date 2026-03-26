export interface MediaFile {
  id: string;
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
  folder?: {
    id: string;
    name: string;
    slug: string;
  };
  uploadedById?: string;
  uploadedBy?: {
    id: string;
    name: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface UploadMediaResponse {
  id: string;
  filename: string;
  url: string;
  mimeType: string;
  size: number;
  width?: number;
  height?: number;
}

export interface UpdateMediaDto {
  alt?: string;
  title?: string;
  folderId?: string;
}

export interface MediaQueryDto {
  mimeType?: string;
  search?: string;
  folderId?: string;
}
