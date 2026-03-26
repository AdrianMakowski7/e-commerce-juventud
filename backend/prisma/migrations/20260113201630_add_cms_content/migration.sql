-- CreateEnum
CREATE TYPE "ContentType" AS ENUM ('HERO', 'SECTION', 'TEXT_BLOCK', 'IMAGE_BLOCK', 'CTA', 'FEATURE');

-- CreateTable
CREATE TABLE "page_contents" (
    "id" TEXT NOT NULL,
    "pageId" TEXT NOT NULL,
    "type" "ContentType" NOT NULL DEFAULT 'SECTION',
    "title" TEXT,
    "subtitle" TEXT,
    "content" TEXT,
    "image" TEXT,
    "imageAlt" TEXT,
    "buttonText" TEXT,
    "buttonLink" TEXT,
    "secondaryButtonText" TEXT,
    "secondaryButtonLink" TEXT,
    "metadata" JSONB,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "page_contents_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "page_contents_pageId_key" ON "page_contents"("pageId");

-- CreateIndex
CREATE INDEX "page_contents_pageId_idx" ON "page_contents"("pageId");

-- CreateIndex
CREATE INDEX "page_contents_type_idx" ON "page_contents"("type");
