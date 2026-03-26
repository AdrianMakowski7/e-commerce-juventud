-- CreateTable
CREATE TABLE "seo_settings" (
    "id" TEXT NOT NULL,
    "siteName" TEXT NOT NULL DEFAULT 'Football Store',
    "siteTitle" TEXT NOT NULL DEFAULT 'Football Store - Official Team Merchandise',
    "siteDescription" TEXT NOT NULL DEFAULT 'Official merchandise store for your favorite football team',
    "siteKeywords" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "ogImage" TEXT,
    "ogType" TEXT NOT NULL DEFAULT 'website',
    "twitterCard" TEXT NOT NULL DEFAULT 'summary_large_image',
    "twitterSite" TEXT,
    "twitterCreator" TEXT,
    "robots" TEXT NOT NULL DEFAULT 'index, follow',
    "googleSiteVerification" TEXT,
    "bingSiteVerification" TEXT,
    "language" TEXT NOT NULL DEFAULT 'es',
    "region" TEXT NOT NULL DEFAULT 'UY',
    "organizationType" TEXT NOT NULL DEFAULT 'SportsOrganization',
    "contactEmail" TEXT,
    "contactPhone" TEXT,
    "address" JSONB,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,

    CONSTRAINT "seo_settings_pkey" PRIMARY KEY ("id")
);
