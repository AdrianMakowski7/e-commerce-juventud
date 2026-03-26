"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeoService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
let SeoService = class SeoService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async get() {
        let seoSettings = await this.prisma.seoSettings.findFirst();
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
    async update(updateSeoDto, userId) {
        let seoSettings = await this.prisma.seoSettings.findFirst();
        if (!seoSettings) {
            seoSettings = await this.prisma.seoSettings.create({
                data: {
                    ...updateSeoDto,
                    updatedBy: userId,
                },
            });
        }
        else {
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
        await this.prisma.seoSettings.deleteMany();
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
};
exports.SeoService = SeoService;
exports.SeoService = SeoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SeoService);
//# sourceMappingURL=seo.service.js.map