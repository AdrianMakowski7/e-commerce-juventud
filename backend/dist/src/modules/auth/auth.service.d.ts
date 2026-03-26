import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '@/common/prisma/prisma.service';
import { RegisterDto, LoginDto, UpdateProfileDto } from './dto/auth.dto';
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    register(registerDto: RegisterDto): Promise<{
        user: {
            id: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            email: string;
            avatar: string | null;
            isAdmin: boolean;
        };
        access_token: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        user: {
            id: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            email: string;
            avatar: string | null;
            isAdmin: boolean;
        };
        access_token: string;
    }>;
    getProfile(userId: string): Promise<{
        id: string;
        isActive: boolean;
        createdAt: Date;
        name: string;
        email: string;
        avatar: string;
        isAdmin: boolean;
    }>;
    updateProfile(userId: string, updateProfileDto: UpdateProfileDto): Promise<{
        id: string;
        isActive: boolean;
        name: string;
        email: string;
        avatar: string;
        isAdmin: boolean;
    }>;
    changePassword(userId: string, currentPassword: string, newPassword: string): Promise<{
        message: string;
    }>;
    getAllUsers(): Promise<{
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        email: string;
        avatar: string;
        isAdmin: boolean;
    }[]>;
    updateUser(userId: string, updateData: {
        isAdmin?: boolean;
        isActive?: boolean;
    }): Promise<{
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        email: string;
        avatar: string;
        isAdmin: boolean;
    }>;
    private generateToken;
}
