"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const content_seed_1 = require("./seeds/content.seed");
const category_cards_seed_1 = require("./seeds/category-cards.seed");
const media_seed_1 = require("./seeds/media.seed");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Seeding database...');
    await prisma.$transaction([
        prisma.cartItem.deleteMany(),
        prisma.cart.deleteMany(),
        prisma.orderItem.deleteMany(),
        prisma.payment.deleteMany(),
        prisma.order.deleteMany(),
        prisma.productImage.deleteMany(),
        prisma.productVariant.deleteMany(),
        prisma.product.deleteMany(),
        prisma.productCategory.deleteMany(),
        prisma.productAnalytics.deleteMany(),
        prisma.pageContent.deleteMany(),
        prisma.user.deleteMany(),
        prisma.storeSettings.deleteMany(),
        prisma.seoSettings.deleteMany(),
    ]);
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await prisma.user.create({
        data: {
            email: 'admin@footballstore.com',
            name: 'Admin',
            password: hashedPassword,
            isAdmin: true,
            isActive: true,
        },
    });
    console.log('✅ Admin user created');
    const jerseyCategory = await prisma.productCategory.create({
        data: {
            name: 'Juego',
            slug: 'juego',
            description: 'Camisetas y equipamiento de juego oficial',
            order: 1,
            isActive: true,
        },
    });
    const trainingCategory = await prisma.productCategory.create({
        data: {
            name: 'Entrenamiento',
            slug: 'entrenamiento',
            description: 'Ropa de entrenamiento',
            order: 2,
            isActive: true,
        },
    });
    const kidsCategory = await prisma.productCategory.create({
        data: {
            name: 'Kids',
            slug: 'kids',
            description: 'Productos para niños',
            order: 3,
            isActive: true,
        },
    });
    const casualCategory = await prisma.productCategory.create({
        data: {
            name: 'Casual',
            slug: 'casual',
            description: 'Ropa casual y de calle',
            order: 4,
            isActive: true,
        },
    });
    console.log('✅ Categories created');
    const homeJersey = await prisma.product.create({
        data: {
            name: 'Camiseta Titular 2024',
            slug: 'camiseta-titular-2024',
            sku: 'JER-HOME-2024',
            description: 'Camiseta oficial titular temporada 2024. Diseño exclusivo con tecnología Dri-FIT para máximo rendimiento.',
            price: 89.99,
            compareAtPrice: 119.99,
            cost: 45.00,
            stock: 100,
            lowStockThreshold: 10,
            trackInventory: true,
            categoryId: jerseyCategory.id,
            featuredImage: 'https://placehold.co/800x800/000000/FFD700?text=Camiseta+Titular',
            isActive: true,
            isFeatured: true,
            isOnSale: true,
            tags: ['camiseta', 'titular', '2024', 'oficial'],
            metaTitle: 'Camiseta Titular 2024 - Tienda Oficial',
            metaDescription: 'Compra la camiseta oficial titular temporada 2024 de tu equipo favorito.',
            images: {
                create: [
                    {
                        url: 'https://placehold.co/800x800/000000/FFD700?text=Camiseta+Titular',
                        alt: 'Camiseta Titular Vista Frontal',
                        order: 0,
                    },
                    {
                        url: 'https://placehold.co/800x800/000000/FFFFFF?text=Vista+Trasera',
                        alt: 'Camiseta Titular Vista Trasera',
                        order: 1,
                    },
                ],
            },
            variants: {
                create: [
                    {
                        name: 'Talla S',
                        sku: 'JER-HOME-2024-S',
                        stock: 20,
                        attributes: { size: 'S' },
                        isActive: true,
                    },
                    {
                        name: 'Talla M',
                        sku: 'JER-HOME-2024-M',
                        stock: 30,
                        attributes: { size: 'M' },
                        isActive: true,
                    },
                    {
                        name: 'Talla L',
                        sku: 'JER-HOME-2024-L',
                        stock: 30,
                        attributes: { size: 'L' },
                        isActive: true,
                    },
                    {
                        name: 'Talla XL',
                        sku: 'JER-HOME-2024-XL',
                        stock: 20,
                        attributes: { size: 'XL' },
                        isActive: true,
                    },
                ],
            },
        },
    });
    const awayJersey = await prisma.product.create({
        data: {
            name: 'Camiseta Suplente 2024',
            slug: 'camiseta-suplente-2024',
            sku: 'JER-AWAY-2024',
            description: 'Camiseta oficial suplente temporada 2024. Diseño alternativo para los partidos de visitante.',
            price: 89.99,
            cost: 45.00,
            stock: 80,
            lowStockThreshold: 10,
            trackInventory: true,
            categoryId: jerseyCategory.id,
            featuredImage: 'https://placehold.co/800x800/FFD700/000000?text=Camiseta+Suplente',
            isActive: true,
            isFeatured: true,
            isOnSale: false,
            tags: ['camiseta', 'suplente', '2024', 'oficial'],
            images: {
                create: [
                    {
                        url: 'https://placehold.co/800x800/FFD700/000000?text=Camiseta+Suplente',
                        alt: 'Camiseta Suplente Vista Frontal',
                        order: 0,
                    },
                ],
            },
            variants: {
                create: [
                    { name: 'Talla S', sku: 'JER-AWAY-2024-S', stock: 15, attributes: { size: 'S' }, isActive: true },
                    { name: 'Talla M', sku: 'JER-AWAY-2024-M', stock: 25, attributes: { size: 'M' }, isActive: true },
                    { name: 'Talla L', sku: 'JER-AWAY-2024-L', stock: 25, attributes: { size: 'L' }, isActive: true },
                    { name: 'Talla XL', sku: 'JER-AWAY-2024-XL', stock: 15, attributes: { size: 'XL' }, isActive: true },
                ],
            },
        },
    });
    await prisma.product.create({
        data: {
            name: 'Sudadera de Entrenamiento',
            slug: 'sudadera-entrenamiento',
            sku: 'TRAIN-HOOD-001',
            description: 'Sudadera oficial de entrenamiento con capucha. Material térmico para entrenamientos en clima frío.',
            price: 69.99,
            compareAtPrice: 89.99,
            cost: 35.00,
            stock: 60,
            categoryId: trainingCategory.id,
            featuredImage: 'https://placehold.co/800x800/2C2C2C/FFD700?text=Sudadera',
            isActive: true,
            isFeatured: false,
            isOnSale: true,
            tags: ['entrenamiento', 'sudadera', 'invierno'],
            images: {
                create: [
                    {
                        url: 'https://placehold.co/800x800/2C2C2C/FFD700?text=Sudadera',
                        alt: 'Sudadera de Entrenamiento',
                        order: 0,
                    },
                ],
            },
            variants: {
                create: [
                    { name: 'Talla M', stock: 20, attributes: { size: 'M' }, isActive: true },
                    { name: 'Talla L', stock: 20, attributes: { size: 'L' }, isActive: true },
                    { name: 'Talla XL', stock: 20, attributes: { size: 'XL' }, isActive: true },
                ],
            },
        },
    });
    await prisma.product.create({
        data: {
            name: 'Gorra Oficial',
            slug: 'gorra-oficial',
            sku: 'ACC-CAP-001',
            description: 'Gorra oficial del equipo con logo bordado. Ajustable, talla única.',
            price: 24.99,
            cost: 10.00,
            stock: 150,
            categoryId: casualCategory.id,
            featuredImage: 'https://placehold.co/800x800/000000/FFD700?text=Gorra',
            isActive: true,
            isFeatured: true,
            isOnSale: false,
            tags: ['gorra', 'accesorio', 'oficial', 'casual'],
            images: {
                create: [
                    {
                        url: 'https://placehold.co/800x800/000000/FFD700?text=Gorra',
                        alt: 'Gorra Oficial',
                        order: 0,
                    },
                ],
            },
        },
    });
    await prisma.product.create({
        data: {
            name: 'Bufanda Oficial',
            slug: 'bufanda-oficial',
            sku: 'ACC-SCARF-001',
            description: 'Bufanda oficial del equipo. Perfecta para los días de partido.',
            price: 19.99,
            cost: 8.00,
            stock: 200,
            categoryId: casualCategory.id,
            featuredImage: 'https://placehold.co/800x800/000000/FFD700?text=Bufanda',
            isActive: true,
            isFeatured: false,
            isOnSale: false,
            tags: ['bufanda', 'accesorio', 'oficial', 'casual'],
            images: {
                create: [
                    {
                        url: 'https://placehold.co/800x800/000000/FFD700?text=Bufanda',
                        alt: 'Bufanda Oficial',
                        order: 0,
                    },
                ],
            },
        },
    });
    await prisma.product.create({
        data: {
            name: 'Pelota de Fútbol Oficial',
            slug: 'pelota-futbol-oficial',
            sku: 'ACC-BALL-001',
            description: 'Pelota oficial de entrenamiento del equipo. Talla 5, aprobada por FIFA.',
            price: 49.99,
            compareAtPrice: 69.99,
            cost: 25.00,
            stock: 50,
            categoryId: trainingCategory.id,
            featuredImage: 'https://placehold.co/800x800/FFFFFF/000000?text=Pelota',
            isActive: true,
            isFeatured: true,
            isOnSale: true,
            tags: ['pelota', 'balón', 'entrenamiento'],
            images: {
                create: [
                    {
                        url: 'https://placehold.co/800x800/FFFFFF/000000?text=Pelota',
                        alt: 'Pelota de Fútbol',
                        order: 0,
                    },
                ],
            },
        },
    });
    await prisma.product.create({
        data: {
            name: 'Camiseta Tercera 2024',
            slug: 'camiseta-tercera-2024',
            sku: 'JER-THIRD-2024',
            description: 'Camiseta tercera equipación 2024. Edición limitada con diseño exclusivo.',
            price: 94.99,
            compareAtPrice: 109.99,
            cost: 47.00,
            stock: 60,
            lowStockThreshold: 10,
            trackInventory: true,
            categoryId: jerseyCategory.id,
            featuredImage: 'https://placehold.co/800x800/4169E1/FFFFFF?text=Camiseta+Tercera',
            isActive: true,
            isFeatured: true,
            isOnSale: true,
            tags: ['camiseta', 'tercera', '2024', 'limitada'],
            images: {
                create: [
                    {
                        url: 'https://placehold.co/800x800/4169E1/FFFFFF?text=Camiseta+Tercera',
                        alt: 'Camiseta Tercera Equipación',
                        order: 0,
                    },
                    {
                        url: 'https://placehold.co/800x800/4169E1/FFD700?text=Vista+Lateral',
                        alt: 'Vista Lateral',
                        order: 1,
                    },
                ],
            },
            variants: {
                create: [
                    { name: 'Talla S', sku: 'JER-THIRD-2024-S', stock: 10, attributes: { size: 'S' }, isActive: true },
                    { name: 'Talla M', sku: 'JER-THIRD-2024-M', stock: 20, attributes: { size: 'M' }, isActive: true },
                    { name: 'Talla L', sku: 'JER-THIRD-2024-L', stock: 20, attributes: { size: 'L' }, isActive: true },
                    { name: 'Talla XL', sku: 'JER-THIRD-2024-XL', stock: 10, attributes: { size: 'XL' }, isActive: true },
                ],
            },
        },
    });
    await prisma.product.create({
        data: {
            name: 'Shorts de Entrenamiento',
            slug: 'shorts-entrenamiento',
            sku: 'TRAIN-SHORT-001',
            description: 'Shorts de entrenamiento oficial. Material transpirable y ligero.',
            price: 34.99,
            cost: 15.00,
            stock: 90,
            categoryId: trainingCategory.id,
            featuredImage: 'https://placehold.co/800x800/000000/FFD700?text=Shorts',
            isActive: true,
            isFeatured: false,
            isOnSale: false,
            tags: ['shorts', 'entrenamiento', 'verano'],
            images: {
                create: [
                    {
                        url: 'https://placehold.co/800x800/000000/FFD700?text=Shorts',
                        alt: 'Shorts de Entrenamiento',
                        order: 0,
                    },
                ],
            },
            variants: {
                create: [
                    { name: 'Talla S', stock: 20, attributes: { size: 'S' }, isActive: true },
                    { name: 'Talla M', stock: 30, attributes: { size: 'M' }, isActive: true },
                    { name: 'Talla L', stock: 25, attributes: { size: 'L' }, isActive: true },
                    { name: 'Talla XL', stock: 15, attributes: { size: 'XL' }, isActive: true },
                ],
            },
        },
    });
    await prisma.product.create({
        data: {
            name: 'Chaqueta de Presentación',
            slug: 'chaqueta-presentacion',
            sku: 'TRAIN-JACKET-001',
            description: 'Chaqueta oficial de presentación. Ideal para viajes y eventos del equipo.',
            price: 79.99,
            compareAtPrice: 99.99,
            cost: 40.00,
            stock: 50,
            categoryId: trainingCategory.id,
            featuredImage: 'https://placehold.co/800x800/2C2C2C/FFD700?text=Chaqueta',
            isActive: true,
            isFeatured: true,
            isOnSale: true,
            tags: ['chaqueta', 'presentación', 'viaje'],
            images: {
                create: [
                    {
                        url: 'https://placehold.co/800x800/2C2C2C/FFD700?text=Chaqueta',
                        alt: 'Chaqueta de Presentación',
                        order: 0,
                    },
                    {
                        url: 'https://placehold.co/800x800/2C2C2C/FFFFFF?text=Vista+Trasera',
                        alt: 'Vista Trasera Chaqueta',
                        order: 1,
                    },
                ],
            },
            variants: {
                create: [
                    { name: 'Talla M', stock: 15, attributes: { size: 'M' }, isActive: true },
                    { name: 'Talla L', stock: 20, attributes: { size: 'L' }, isActive: true },
                    { name: 'Talla XL', stock: 15, attributes: { size: 'XL' }, isActive: true },
                ],
            },
        },
    });
    await prisma.product.create({
        data: {
            name: 'Medias Oficiales Pack x3',
            slug: 'medias-oficiales-pack',
            sku: 'ACC-SOCK-PACK',
            description: 'Pack de 3 pares de medias oficiales del equipo. Tallas S/M y L/XL disponibles.',
            price: 29.99,
            cost: 12.00,
            stock: 120,
            categoryId: jerseyCategory.id,
            featuredImage: 'https://placehold.co/800x800/000000/FFD700?text=Medias+Pack',
            isActive: true,
            isFeatured: false,
            isOnSale: false,
            tags: ['medias', 'pack', 'accesorio', 'juego'],
            images: {
                create: [
                    {
                        url: 'https://placehold.co/800x800/000000/FFD700?text=Medias+Pack',
                        alt: 'Pack de Medias',
                        order: 0,
                    },
                ],
            },
            variants: {
                create: [
                    { name: 'Talla S/M', stock: 60, attributes: { size: 'S/M' }, isActive: true },
                    { name: 'Talla L/XL', stock: 60, attributes: { size: 'L/XL' }, isActive: true },
                ],
            },
        },
    });
    await prisma.product.create({
        data: {
            name: 'Camiseta Titular Niños 2024',
            slug: 'camiseta-titular-ninos-2024',
            sku: 'JER-HOME-KIDS-2024',
            description: 'Camiseta oficial titular para niños temporada 2024. Misma calidad que la versión adulta.',
            price: 59.99,
            compareAtPrice: 79.99,
            cost: 30.00,
            stock: 80,
            lowStockThreshold: 10,
            trackInventory: true,
            categoryId: kidsCategory.id,
            featuredImage: 'https://placehold.co/800x800/000000/FFD700?text=Camiseta+Kids',
            isActive: true,
            isFeatured: true,
            isOnSale: true,
            tags: ['camiseta', 'kids', 'niños', '2024', 'titular'],
            images: {
                create: [
                    {
                        url: 'https://placehold.co/800x800/000000/FFD700?text=Camiseta+Kids',
                        alt: 'Camiseta Titular Niños',
                        order: 0,
                    },
                ],
            },
            variants: {
                create: [
                    { name: 'Talla 4', sku: 'JER-HOME-KIDS-4', stock: 20, attributes: { size: '4' }, isActive: true },
                    { name: 'Talla 6', sku: 'JER-HOME-KIDS-6', stock: 20, attributes: { size: '6' }, isActive: true },
                    { name: 'Talla 8', sku: 'JER-HOME-KIDS-8', stock: 20, attributes: { size: '8' }, isActive: true },
                    { name: 'Talla 10', sku: 'JER-HOME-KIDS-10', stock: 20, attributes: { size: '10' }, isActive: true },
                ],
            },
        },
    });
    console.log('✅ Products created (11 products total)');
    await prisma.storeSettings.create({
        data: {
            storeName: 'Football Team Store',
            storeDescription: 'Tienda oficial del equipo. Encuentra todas las camisetas, ropa de entrenamiento y accesorios oficiales.',
            primaryColor: '#000000',
            secondaryColor: '#FFD700',
            accentColor: '#2C2C2C',
            defaultShippingCost: 5.99,
            freeShippingThreshold: 100.00,
            socialMedia: {
                instagram: 'https://instagram.com/footballteam',
                facebook: 'https://facebook.com/footballteam',
                twitter: 'https://twitter.com/footballteam',
                youtube: 'https://youtube.com/footballteam',
            },
        },
    });
    console.log('✅ Store settings created');
    await prisma.seoSettings.create({
        data: {
            siteName: 'Club Atlético Juventud de Las Piedras',
            siteTitle: 'Tienda Oficial - Club Atlético Juventud de Las Piedras',
            siteDescription: 'Tienda oficial del Club Atlético Juventud de Las Piedras. Encuentra camisetas, ropa deportiva y productos oficiales del club.',
            siteKeywords: ['juventud', 'las piedras', 'futbol', 'uruguay', 'camisetas', 'tienda oficial', 'merchandising'],
            ogType: 'website',
            twitterCard: 'summary_large_image',
            robots: 'index, follow',
            language: 'es',
            region: 'UY',
            organizationType: 'SportsOrganization',
            contactEmail: 'info@juventudlaspiedras.com',
        },
    });
    console.log('✅ SEO settings created');
    await (0, content_seed_1.seedContent)();
    await (0, category_cards_seed_1.seedCategoryCards)();
    await (0, media_seed_1.seedMedia)();
    console.log('\n🎉 Seeding completed successfully!');
    console.log('\n📝 Admin credentials:');
    console.log('   Email: admin@footballstore.com');
    console.log('   Password: admin123');
}
main()
    .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map