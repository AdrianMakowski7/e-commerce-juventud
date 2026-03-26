"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fixCategoryImages = fixCategoryImages;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function fixCategoryImages() {
    console.log('🔧 Fixing category card image URLs...');
    const baseUrl = process.env.API_URL || 'http://localhost:3001';
    const updates = [
        {
            pageId: 'home_category_juego',
            image: `${baseUrl}/uploads/juego.png`,
        },
        {
            pageId: 'home_category_ofertas',
            image: `${baseUrl}/uploads/banner.jpeg`,
        },
        {
            pageId: 'home_category_entrenamiento',
            image: `${baseUrl}/uploads/entrenamiento.png`,
        },
        {
            pageId: 'home_category_kids',
            image: `${baseUrl}/uploads/kids.png`,
        },
        {
            pageId: 'home_category_casual',
            image: `${baseUrl}/uploads/casual.png`,
        },
    ];
    for (const update of updates) {
        await prisma.pageContent.update({
            where: { pageId: update.pageId },
            data: { image: update.image },
        });
        console.log(`✅ Updated ${update.pageId} to ${update.image}`);
    }
    console.log(`✅ Fixed ${updates.length} category card images`);
}
fixCategoryImages()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=fix-category-images.seed.js.map