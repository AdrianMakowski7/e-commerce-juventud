import api from '../config/axios';
import { MediaFolder } from '@/interfaces';

export const foldersActions = {
  getAll: async (): Promise<MediaFolder[]> => {
    const response = await api.get('/media-folders');
    return response.data;
  },

  getOne: async (id: string): Promise<MediaFolder> => {
    const response = await api.get(`/media-folders/${id}`);
    return response.data;
  },

  getBySlug: async (slug: string): Promise<MediaFolder> => {
    const response = await api.get(`/media-folders/slug/${slug}`);
    return response.data;
  },

  getFilesInFolder: async (
    id: string,
    page: number = 1,
    limit: number = 20,
  ): Promise<{ data: any[]; meta: any }> => {
    const response = await api.get(`/media-folders/${id}/files`, {
      params: { page, limit },
    });
    return response.data;
  },

  create: async (data: {
    name: string;
    slug: string;
    description?: string;
    parentId?: string;
  }): Promise<MediaFolder> => {
    const response = await api.post('/media-folders', data);
    return response.data;
  },

  update: async (
    id: string,
    data: {
      name?: string;
      slug?: string;
      description?: string;
      parentId?: string;
    },
  ): Promise<MediaFolder> => {
    const response = await api.patch(`/media-folders/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/media-folders/${id}`);
  },
};
