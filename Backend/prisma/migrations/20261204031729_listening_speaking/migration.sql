-- CreateTable
CREATE TABLE "ListeningLesson" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT,
    "level" "Level" NOT NULL DEFAULT 'A1',
    "accessTier" "AccessTier" NOT NULL DEFAULT 'FREE',
    "order" INTEGER NOT NULL DEFAULT 0,
    "audioUrl" TEXT NOT NULL,
    "transcript" TEXT NOT NULL,
    "items" JSONB NOT NULL,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ListeningLesson_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SpeakingLesson" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT,
    "level" "Level" NOT NULL DEFAULT 'A1',
    "accessTier" "AccessTier" NOT NULL DEFAULT 'FREE',
    "order" INTEGER NOT NULL DEFAULT 0,
    "keyLanguage" JSONB NOT NULL,
    "sampleTitle" TEXT NOT NULL,
    "sampleText" TEXT NOT NULL,
    "practiceItems" JSONB NOT NULL,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SpeakingLesson_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ListeningLesson_slug_key" ON "ListeningLesson"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "SpeakingLesson_slug_key" ON "SpeakingLesson"("slug");
