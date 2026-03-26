export declare class CreateProductDto {
    name: string;
    description?: string;
    slug: string;
    sku?: string;
    price: number;
    compareAtPrice?: number;
    cost?: number;
    stock: number;
    lowStockThreshold?: number;
    trackInventory?: boolean;
    weight?: number;
    dimensions?: string;
    featuredImage?: string;
    categoryId?: string;
    metaTitle?: string;
    metaDescription?: string;
    tags?: string[];
    isActive?: boolean;
    isFeatured?: boolean;
    isOnSale?: boolean;
    images?: Array<{
        url: string;
        alt?: string;
        order: number;
    }>;
    variants?: Array<{
        name: string;
        sku?: string;
        price?: number;
        stock: number;
        attributes: any;
    }>;
}
export declare class UpdateProductDto {
    name?: string;
    description?: string;
    slug?: string;
    sku?: string;
    price?: number;
    compareAtPrice?: number;
    cost?: number;
    stock?: number;
    lowStockThreshold?: number;
    trackInventory?: boolean;
    weight?: number;
    dimensions?: string;
    featuredImage?: string;
    categoryId?: string;
    metaTitle?: string;
    metaDescription?: string;
    tags?: string[];
    isActive?: boolean;
    isFeatured?: boolean;
    isOnSale?: boolean;
    images?: Array<{
        url: string;
        alt?: string;
        order: number;
    }>;
    variants?: Array<{
        name: string;
        sku?: string;
        price?: number;
        stock: number;
        attributes: any;
        isActive?: boolean;
    }>;
}
export declare class ProductQueryDto {
    categoryId?: string;
    isFeatured?: boolean;
    isOnSale?: boolean;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    page?: number;
    limit?: number;
    sortBy?: 'createdAt' | 'price' | 'name' | 'sales';
    sortOrder?: 'asc' | 'desc';
}
