import { Injectable, BadRequestException } from '@nestjs/common';
import { extname } from 'path';
import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join } from 'path';
import { PrismaService } from '../../common/prisma/prisma.service';
import * as sharp from 'sharp';

@Injectable()
export class UploadService {
  private readonly uploadPath = join(process.cwd(), 'public', 'uploads');
  private readonly allowedImageTypes = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
  private readonly maxFileSize = 5 * 1024 * 1024; // 5MB

  constructor(private prisma: PrismaService) {}

  async uploadImage(file: Express.Multer.File, folderId?: string): Promise<string> {
    // Validar que sea una imagen
    const ext = extname(file.originalname).toLowerCase();
    if (!this.allowedImageTypes.includes(ext)) {
      throw new BadRequestException(
        `Invalid file type. Allowed types: ${this.allowedImageTypes.join(', ')}`,
      );
    }

    // Validar tamaño
    if (file.size > this.maxFileSize) {
      throw new BadRequestException(`File size exceeds maximum allowed size of 5MB`);
    }

    // Crear carpeta de uploads si no existe
    if (!existsSync(this.uploadPath)) {
      await mkdir(this.uploadPath, { recursive: true });
    }

    // Generar nombre único para el archivo
    const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    const filepath = join(this.uploadPath, filename);
    const relativePath = `/uploads/${filename}`;

    // Guardar archivo
    await writeFile(filepath, file.buffer);

    // Obtener dimensiones de la imagen
    let width: number | undefined;
    let height: number | undefined;
    try {
      const metadata = await sharp(file.buffer).metadata();
      width = metadata.width;
      height = metadata.height;
    } catch (error) {
      console.error('Error getting image metadata:', error);
    }

    // Guardar en base de datos
    await this.prisma.mediaFile.create({
      data: {
        filename: file.originalname,
        path: relativePath,
        url: relativePath,
        mimeType: file.mimetype,
        size: file.size,
        width,
        height,
        folderId: folderId || null,
      },
    });

    // Retornar URL relativa
    return relativePath;
  }

  async uploadMultipleImages(files: Express.Multer.File[], folderId?: string): Promise<string[]> {
    const uploadPromises = files.map((file) => this.uploadImage(file, folderId));
    return Promise.all(uploadPromises);
  }

  validateImageFile(file: Express.Multer.File): boolean {
    const ext = extname(file.originalname).toLowerCase();
    return (
      this.allowedImageTypes.includes(ext) &&
      file.size <= this.maxFileSize &&
      file.mimetype.startsWith('image/')
    );
  }
}
