export declare class CreateCategoryDto {
    name: string;
    description?: string;
    slug: string;
    image?: string;
    icon?: string;
    order?: number;
    isActive?: boolean;
    parentId?: string;
}
export declare class UpdateCategoryDto {
    name?: string;
    description?: string;
    slug?: string;
    image?: string;
    icon?: string;
    order?: number;
    isActive?: boolean;
    parentId?: string;
}
