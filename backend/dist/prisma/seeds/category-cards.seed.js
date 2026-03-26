"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedCategoryCards = seedCategoryCards;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function seedCategoryCards() {
    console.log('🎴 Seeding category cards...');
    const categoryCards = [
        {
            pageId: 'home_category_juego',
            type: client_1.ContentType.FEATURE,
            title: 'Juego',
            image: '/images/juego.png',
            buttonLink: '/store?category=juego',
            order: 1,
        },
        {
            pageId: 'home_category_ofertas',
            type: client_1.ContentType.FEATURE,
            title: 'Ofertas',
            image: 'https://placehold.co/400x300/DC143C/FFFFFF?text=Ofertas',
            buttonLink: '/store?isOnSale=true',
            order: 2,
        },
        {
            pageId: 'home_category_entrenamiento',
            type: client_1.ContentType.FEATURE,
            title: 'Entrenamiento',
            image: '/images/entrenamiento.png',
            buttonLink: '/store?category=entrenamiento',
            order: 3,
        },
        {
            pageId: 'home_category_kids',
            type: client_1.ContentType.FEATURE,
            title: 'Kids',
            image: '/images/kids.png',
            buttonLink: '/store?category=kids',
            order: 4,
        },
        {
            pageId: 'home_category_casual',
            type: client_1.ContentType.FEATURE,
            title: 'Casual',
            image: '/images/casual.png',
            buttonLink: '/store?category=casual',
            order: 5,
        },
    ];
    for (const card of categoryCards) {
        await prisma.pageContent.upsert({
            where: { pageId: card.pageId },
            update: card,
            create: card,
        });
    }
    console.log(`✅ Created ${categoryCards.length} category cards`);
}
//# sourceMappingURL=category-cards.seed.js.map