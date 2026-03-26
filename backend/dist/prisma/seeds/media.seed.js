"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedMedia = seedMedia;
const client_1 = require("@prisma/client");
const fs = require("fs");
const path = require("path");
const prisma = new client_1.PrismaClient();
async function seedMedia() {
    console.log('📸 Seeding media files...');
    const admin = await prisma.user.findFirst({
        where: { isAdmin: true },
    });
    if (!admin) {
        console.log('⚠️  No admin user found, skipping media seed');
        return;
    }
    const frontendPublicPath = path.join(process.cwd(), '..', 'frontend', 'public', 'images');
    const backendUploadsPath = path.join(process.cwd(), 'public', 'uploads');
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
        if (!fs.existsSync(sourcePath)) {
            console.log(`⚠️  File not found: ${sourcePath}`);
            continue;
        }
        try {
            fs.copyFileSync(sourcePath, destPath);
            const stats = fs.statSync(destPath);
            const ext = path.extname(imageInfo.filename).toLowerCase();
            let mimeType = 'image/jpeg';
            if (ext === '.png')
                mimeType = 'image/png';
            if (ext === '.jpg' || ext === '.jpeg')
                mimeType = 'image/jpeg';
            if (ext === '.gif')
                mimeType = 'image/gif';
            if (ext === '.webp')
                mimeType = 'image/webp';
            let dimensions = { width: undefined, height: undefined };
            try {
                const sizeOf = require('image-size');
                const imageBuffer = fs.readFileSync(destPath);
                const size = sizeOf.imageSize(imageBuffer);
                dimensions = {
                    width: size.width,
                    height: size.height,
                };
            }
            catch (error) {
                console.error(`Error getting dimensions for ${imageInfo.filename}:`, error);
            }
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
        }
        catch (error) {
            console.error(`Error seeding ${imageInfo.filename}:`, error);
        }
    }
    console.log(`✅ Seeded ${seededCount} media files`);
}
//# sourceMappingURL=media.seed.js.map