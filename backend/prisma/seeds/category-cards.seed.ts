import { PrismaClient, ContentType } from '@prisma/client';

const prisma = new PrismaClient();

export async function seedCategoryCards() {
  console.log('🎴 Seeding category cards...');

  const categoryCards = [
    {
      pageId: 'home_category_juego',
      type: ContentType.FEATURE,
      title: 'Juego',
      image: '/images/juego.png',
      buttonLink: '/store?category=juego',
      order: 1,
    },
    {
      pageId: 'home_category_ofertas',
      type: ContentType.FEATURE,
      title: 'Ofertas',
      image: 'https://placehold.co/400x300/DC143C/FFFFFF?text=Ofertas',
      buttonLink: '/store?isOnSale=true',
      order: 2,
    },
    {
      pageId: 'home_category_entrenamiento',
      type: ContentType.FEATURE,
      title: 'Entrenamiento',
      image: '/images/entrenamiento.png',
      buttonLink: '/store?category=entrenamiento',
      order: 3,
    },
    {
      pageId: 'home_category_kids',
      type: ContentType.FEATURE,
      title: 'Kids',
      image: '/images/kids.png',
      buttonLink: '/store?category=kids',
      order: 4,
    },
    {
      pageId: 'home_category_casual',
      type: ContentType.FEATURE,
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
