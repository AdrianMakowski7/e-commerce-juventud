import api from '../config/axios';
import { PageContent, CreateContentDto, UpdateContentDto } from '@/interfaces/content';

export const contentActions = {
  getAll: async (): Promise<PageContent[]> => {
    const response = await api.get('/content');
    return response.data;
  },

  getByPageId: async (pageId: string): Promise<PageContent> => {
    const response = await api.get(`/content/page/${pageId}`);
    return response.data;
  },

  getMultiple: async (pageIds: string[]): Promise<PageContent[]> => {
    const response = await api.get(`/content/multiple?pageIds=${pageIds.join(',')}`);
    return response.data;
  },

  getOne: async (id: string): Promise<PageContent> => {
    const response = await api.get(`/content/${id}`);
    return response.data;
  },

  create: async (data: CreateContentDto): Promise<PageContent> => {
    const response = await api.post('/content', data);
    return response.data;
  },

  update: async (id: string, data: UpdateContentDto): Promise<PageContent> => {
    const response = await api.patch(`/content/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/content/${id}`);
  },
};
