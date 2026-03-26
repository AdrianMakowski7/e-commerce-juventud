export enum ContentType {
  HERO = 'HERO',
  SECTION = 'SECTION',
  TEXT_BLOCK = 'TEXT_BLOCK',
  IMAGE_BLOCK = 'IMAGE_BLOCK',
  CTA = 'CTA',
  FEATURE = 'FEATURE',
}

export interface PageContent {
  id: string;
  pageId: string;
  type: ContentType;
  title?: string;
  subtitle?: string;
  content?: string;
  image?: string;
  imageAlt?: string;
  buttonText?: string;
  buttonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  metadata?: any;
  isActive: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateContentDto {
  pageId: string;
  type?: ContentType;
  title?: string;
  subtitle?: string;
  content?: string;
  image?: string;
  imageAlt?: string;
  buttonText?: string;
  buttonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  metadata?: any;
  isActive?: boolean;
  order?: number;
}

export interface UpdateContentDto {
  pageId?: string;
  type?: ContentType;
  title?: string;
  subtitle?: string;
  content?: string;
  image?: string;
  imageAlt?: string;
  buttonText?: string;
  buttonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  metadata?: any;
  isActive?: boolean;
  order?: number;
}
