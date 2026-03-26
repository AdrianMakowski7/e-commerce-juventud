"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedContent = seedContent;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function seedContent() {
    console.log('🌱 Seeding content...');
    await prisma.pageContent.upsert({
        where: { pageId: 'home_hero' },
        update: {},
        create: {
            pageId: 'home_hero',
            type: client_1.ContentType.HERO,
            title: 'Club Atlético Juventud de Las Piedras',
            subtitle: 'Tienda Oficial - Encuentra camisetas, equipos y merchandising del Juve',
            image: '/images/banner.jpeg',
            imageAlt: 'Club Atlético Juventud de Las Piedras - Estadio Parque Artigas Las Piedras',
            buttonText: 'Ver Productos',
            buttonLink: '/store',
            secondaryButtonText: 'Ver Ofertas',
            secondaryButtonLink: '/store?isOnSale=true',
            isActive: true,
            order: 1,
        },
    });
    console.log('✅ Content seeded successfully!');
}
//# sourceMappingURL=content.seed.js.map