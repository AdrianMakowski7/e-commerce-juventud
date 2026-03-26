import { ContentType } from '@prisma/client';
export declare class CreateContentDto {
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
export declare class UpdateContentDto {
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
