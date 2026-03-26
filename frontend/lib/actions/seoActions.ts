import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    Authorization: token ? `Bearer ${token}` : '',
  };
};

export interface SeoSettings {
  id: string;
  siteName: string;
  siteTitle: string;
  siteDescription: string;
  siteKeywords: string[];
  ogImage?: string;
  ogType: string;
  twitterCard: string;
  twitterSite?: string;
  twitterCreator?: string;
  robots: string;
  googleSiteVerification?: string;
  bingSiteVerification?: string;
  language: string;
  region: string;
  organizationType: string;
  contactEmail?: string;
  contactPhone?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
  };
  updatedAt: string;
  updatedBy?: string;
}

export interface UpdateSeoDto {
  siteName?: string;
  siteTitle?: string;
  siteDescription?: string;
  siteKeywords?: string[];
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  twitterSite?: string;
  twitterCreator?: string;
  robots?: string;
  googleSiteVerification?: string;
  bingSiteVerification?: string;
  language?: string;
  region?: string;
  organizationType?: string;
  contactEmail?: string;
  contactPhone?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
  };
}

export const seoActions = {
  async get(): Promise<SeoSettings> {
    const response = await axios.get(`${API_URL}/seo`);
    return response.data;
  },

  async update(data: UpdateSeoDto): Promise<SeoSettings> {
    const response = await axios.put(`${API_URL}/seo`, data, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  async reset(): Promise<SeoSettings> {
    const response = await axios.post(`${API_URL}/seo/reset`, {}, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },
};
