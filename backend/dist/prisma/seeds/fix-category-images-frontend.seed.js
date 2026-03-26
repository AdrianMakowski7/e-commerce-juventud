"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function fixCategoryImagesFrontend() {
    console.log('🔧 Fixing category card image URLs to use frontend paths...');
    const updates = [
        {
            pageId: 'home_category_juego',
            image: '/images/juego.png',
        },
        {
            pageId: 'home_category_ofertas',
            image: '/images/banner.jpeg',
        },
        {
            pageId: 'home_category_entrenamiento',
            image: '/images/entrenamiento.png',
        },
        {
            pageId: 'home_category_kids',
            image: '/images/kids.png',
        },
        {
            pageId: 'home_category_casual',
            image: '/images/casual.png',
        },
    ];
    for (const update of updates) {
        await prisma.pageContent.update({
            where: { pageId: update.pageId },
            data: { image: update.image },
        });
        console.log(`✅ Updated ${update.pageId} to ${update.image}`);
    }
    console.log(`✅ Fixed ${updates.length} category card images to use frontend paths`);
}
fixCategoryImagesFrontend()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=fix-category-images-frontend.seed.js.map