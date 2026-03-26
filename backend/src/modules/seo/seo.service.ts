import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { UpdateSeoDto } from './dto/seo.dto';

@Injectable()
export class SeoService {
  constructor(private prisma: PrismaService) {}

  async get() {
    // Obtener la configuración SEO (siempre hay solo un registro)
    let seoSettings = await this.prisma.seoSettings.findFirst();

    // Si no existe, crear una con valores por defecto
    if (!seoSettings) {
      seoSettings = await this.prisma.seoSettings.create({
        data: {
          siteName: 'Football Store',
          siteTitle: 'Football Store - Official Team Merchandise',
          siteDescription: 'Official merchandise store for your favorite football team',
          siteKeywords: ['football', 'soccer', 'merchandise', 'store', 'team'],
          ogType: 'website',
          twitterCard: 'summary_large_image',
          robots: 'index, follow',
          language: 'es',
          region: 'UY',
          organizationType: 'SportsOrganization',
        },
      });
    }

    return seoSettings;
  }

  async update(updateSeoDto: UpdateSeoDto, userId?: string) {
    // Obtener el registro existente o crear uno nuevo
    let seoSettings = await this.prisma.seoSettings.findFirst();

    if (!seoSettings) {
      // Crear si no existe
      seoSettings = await this.prisma.seoSettings.create({
        data: {
          ...updateSeoDto,
          updatedBy: userId,
        },
      });
    } else {
      // Actualizar el existente
      seoSettings = await this.prisma.seoSettings.update({
        where: { id: seoSettings.id },
        data: {
          ...updateSeoDto,
          updatedBy: userId,
        },
      });
    }

    return seoSettings;
  }

  async reset() {
    // Eliminar todas las configuraciones SEO
    await this.prisma.seoSettings.deleteMany();

    // Crear una nueva con valores por defecto
    return this.prisma.seoSettings.create({
      data: {
        siteName: 'Football Store',
        siteTitle: 'Football Store - Official Team Merchandise',
        siteDescription: 'Official merchandise store for your favorite football team',
        siteKeywords: ['football', 'soccer', 'merchandise', 'store', 'team'],
        ogType: 'website',
        twitterCard: 'summary_large_image',
        robots: 'index, follow',
        language: 'es',
        region: 'UY',
        organizationType: 'SportsOrganization',
      },
    });
  }
}
