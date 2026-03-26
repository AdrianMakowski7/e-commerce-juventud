import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

export async function seedMedia() {
  console.log('📸 Seeding media files...');

  // Obtener el admin user para asignar como uploader
  const admin = await prisma.user.findFirst({
    where: { isAdmin: true },
  });

  if (!admin) {
    console.log('⚠️  No admin user found, skipping media seed');
    return;
  }

  const frontendPublicPath = path.join(process.cwd(), '..', 'frontend', 'public', 'images');
  const backendUploadsPath = path.join(process.cwd(), 'public', 'uploads');

  // Crear carpeta uploads si no existe
  if (!fs.existsSync(backendUploadsPath)) {
    fs.mkdirSync(backendUploadsPath, { recursive: true });
  }

  const imagesToSeed = [
    {
      filename: 'banner.jpeg',
      title: 'Banner Principal',
      alt: 'Banner principal de la tienda',
    },
    {
      filename: 'juego.png',
      title: 'Categoría Juego',
      alt: 'Imagen de categoría Juego',
    },
    {
      filename: 'entrenamiento.png',
      title: 'Categoría Entrenamiento',
      alt: 'Imagen de categoría Entrenamiento',
    },
    {
      filename: 'kids.png',
      title: 'Categoría Kids',
      alt: 'Imagen de categoría Kids',
    },
    {
      filename: 'casual.png',
      title: 'Categoría Casual',
      alt: 'Imagen de categoría Casual',
    },
  ];

  let seededCount = 0;

  for (const imageInfo of imagesToSeed) {
    const sourcePath = path.join(frontendPublicPath, imageInfo.filename);
    const destPath = path.join(backendUploadsPath, imageInfo.filename);

    // Verificar si el archivo existe
    if (!fs.existsSync(sourcePath)) {
      console.log(`⚠️  File not found: ${sourcePath}`);
      continue;
    }

    try {
      // Copiar archivo a uploads
      fs.copyFileSync(sourcePath, destPath);

      // Obtener info del archivo
      const stats = fs.statSync(destPath);
      const ext = path.extname(imageInfo.filename).toLowerCase();
      let mimeType = 'image/jpeg';
      if (ext === '.png') mimeType = 'image/png';
      if (ext === '.jpg' || ext === '.jpeg') mimeType = 'image/jpeg';
      if (ext === '.gif') mimeType = 'image/gif';
      if (ext === '.webp') mimeType = 'image/webp';

      // Obtener dimensiones usando image-size
      let dimensions = { width: undefined, height: undefined };
      try {
        const sizeOf = require('image-size');
        const imageBuffer = fs.readFileSync(destPath);
        const size = sizeOf.imageSize(imageBuffer);
        dimensions = {
          width: size.width,
          height: size.height,
        };
      } catch (error) {
        console.error(`Error getting dimensions for ${imageInfo.filename}:`, error);
      }

      // Crear en base de datos
      await prisma.mediaFile.create({
        data: {
          filename: imageInfo.filename,
          path: `/uploads/${imageInfo.filename}`,
          url: `http://localhost:3001/uploads/${imageInfo.filename}`,
          mimeType,
          size: stats.size,
          width: dimensions.width,
          height: dimensions.height,
          alt: imageInfo.alt,
          title: imageInfo.title,
          uploadedById: admin.id,
        },
      });

      seededCount++;
      console.log(`✅ Seeded: ${imageInfo.filename}`);
    } catch (error) {
      console.error(`Error seeding ${imageInfo.filename}:`, error);
    }
  }

  console.log(`✅ Seeded ${seededCount} media files`);
}
