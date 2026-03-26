import axios from 'axios';
import { MediaFile, UpdateMediaDto, MediaQueryDto } from '@/interfaces/media';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    Authorization: token ? `Bearer ${token}` : '',
  };
};

export const mediaActions = {
  async upload(file: File, folderId?: string): Promise<MediaFile> {
    const formData = new FormData();
    formData.append('file', file);
    if (folderId) {
      formData.append('folderId', folderId);
    }

    const response = await axios.post(`${API_URL}/media/upload`, formData, {
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async getAll(query?: MediaQueryDto): Promise<MediaFile[]> {
    const response = await axios.get(`${API_URL}/media`, {
      headers: getAuthHeaders(),
      params: query,
    });
    return response.data;
  },

  async getOne(id: string): Promise<MediaFile> {
    const response = await axios.get(`${API_URL}/media/${id}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  async update(id: string, data: UpdateMediaDto): Promise<MediaFile> {
    const response = await axios.patch(`${API_URL}/media/${id}`, data, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await axios.delete(`${API_URL}/media/${id}`, {
      headers: getAuthHeaders(),
    });
  },
};
