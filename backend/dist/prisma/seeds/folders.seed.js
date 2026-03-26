"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function seedMediaFolders() {
    console.log('🔧 Seeding media folders...');
    const folders = [
        {
            name: 'Productos',
            slug: 'productos',
            description: 'Imágenes de productos de la tienda',
        },
        {
            name: 'Portadas',
            slug: 'portadas',
            description: 'Imágenes de portada y banners',
        },
        {
            name: 'Categorías',
            slug: 'categorias',
            description: 'Imágenes de categorías',
        },
        {
            name: 'Contenido',
            slug: 'contenido',
            description: 'Imágenes de contenido general y páginas',
        },
    ];
    for (const folder of folders) {
        await prisma.mediaFolder.upsert({
            where: { slug: folder.slug },
            update: folder,
            create: folder,
        });
        console.log(`✅ Folder ${folder.name} created/updated`);
    }
    console.log(`✅ Seeded ${folders.length} media folders`);
}
seedMediaFolders()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=folders.seed.js.map