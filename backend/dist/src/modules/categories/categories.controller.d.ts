import { CategoriesService } from './categories.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    create(createCategoryDto: CreateCategoryDto): Promise<{
        _count: {
            products: number;
        };
        parent: {
            id: string;
            image: string | null;
            isActive: boolean;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            slug: string;
            icon: string | null;
            parentId: string | null;
        };
        subcategories: {
            id: string;
            image: string | null;
            isActive: boolean;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            slug: string;
            icon: string | null;
            parentId: string | null;
        }[];
    } & {
        id: string;
        image: string | null;
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        icon: string | null;
        parentId: string | null;
    }>;
    findAll(): Promise<({
        _count: {
            products: number;
        };
        parent: {
            id: string;
            image: string | null;
            isActive: boolean;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            slug: string;
            icon: string | null;
            parentId: string | null;
        };
        subcategories: {
            id: string;
            image: string | null;
            isActive: boolean;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            slug: string;
            icon: string | null;
            parentId: string | null;
        }[];
    } & {
        id: string;
        image: string | null;
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        icon: string | null;
        parentId: string | null;
    })[]>;
    findAllAdmin(): Promise<({
        _count: {
            products: number;
        };
        parent: {
            id: string;
            image: string | null;
            isActive: boolean;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            slug: string;
            icon: string | null;
            parentId: string | null;
        };
        subcategories: {
            id: string;
            image: string | null;
            isActive: boolean;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            slug: string;
            icon: string | null;
            parentId: string | null;
        }[];
    } & {
        id: string;
        image: string | null;
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        icon: string | null;
        parentId: string | null;
    })[]>;
    getTopLevel(): Promise<({
        _count: {
            products: number;
        };
        subcategories: {
            id: string;
            image: string | null;
            isActive: boolean;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            slug: string;
            icon: string | null;
            parentId: string | null;
        }[];
    } & {
        id: string;
        image: string | null;
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        icon: string | null;
        parentId: string | null;
    })[]>;
    getHierarchy(): Promise<({
        _count: {
            products: number;
        };
        subcategories: ({
            _count: {
                products: number;
            };
            subcategories: {
                id: string;
                image: string | null;
                isActive: boolean;
                order: number;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                description: string | null;
                slug: string;
                icon: string | null;
                parentId: string | null;
            }[];
        } & {
            id: string;
            image: string | null;
            isActive: boolean;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            slug: string;
            icon: string | null;
            parentId: string | null;
        })[];
    } & {
        id: string;
        image: string | null;
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        icon: string | null;
        parentId: string | null;
    })[]>;
    findBySlug(slug: string): Promise<{
        _count: {
            products: number;
        };
        parent: {
            id: string;
            image: string | null;
            isActive: boolean;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            slug: string;
            icon: string | null;
            parentId: string | null;
        };
        subcategories: {
            id: string;
            image: string | null;
            isActive: boolean;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            slug: string;
            icon: string | null;
            parentId: string | null;
        }[];
    } & {
        id: string;
        image: string | null;
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        icon: string | null;
        parentId: string | null;
    }>;
    findOne(id: string): Promise<{
        _count: {
            products: number;
        };
        parent: {
            id: string;
            image: string | null;
            isActive: boolean;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            slug: string;
            icon: string | null;
            parentId: string | null;
        };
        subcategories: {
            id: string;
            image: string | null;
            isActive: boolean;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            slug: string;
            icon: string | null;
            parentId: string | null;
        }[];
    } & {
        id: string;
        image: string | null;
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        icon: string | null;
        parentId: string | null;
    }>;
    update(id: string, updateCategoryDto: UpdateCategoryDto): Promise<{
        _count: {
            products: number;
        };
        parent: {
            id: string;
            image: string | null;
            isActive: boolean;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            slug: string;
            icon: string | null;
            parentId: string | null;
        };
        subcategories: {
            id: string;
            image: string | null;
            isActive: boolean;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            slug: string;
            icon: string | null;
            parentId: string | null;
        }[];
    } & {
        id: string;
        image: string | null;
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        icon: string | null;
        parentId: string | null;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
