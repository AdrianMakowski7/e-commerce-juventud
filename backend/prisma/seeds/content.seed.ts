import { PrismaClient, ContentType } from '@prisma/client';

const prisma = new PrismaClient();

export async function seedContent() {
  console.log('🌱 Seeding content...');

  // Hero del Home
  await prisma.pageContent.upsert({
    where: { pageId: 'home_hero' },
    update: {},
    create: {
      pageId: 'home_hero',
      type: ContentType.HERO,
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
