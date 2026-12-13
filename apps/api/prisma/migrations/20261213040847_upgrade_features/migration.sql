-- AlterTable
ALTER TABLE "Appointment" ADD COLUMN     "isManualBlock" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "notes" TEXT,
ADD COLUMN     "source" TEXT NOT NULL DEFAULT 'WEB';

-- AlterTable
ALTER TABLE "AssessmentDefinition" ADD COLUMN     "author" TEXT,
ADD COLUMN     "purpose" TEXT,
ADD COLUMN     "questionCount" INTEGER;

-- CreateTable
CREATE TABLE "DocumentChunk" (
    "id" TEXT NOT NULL,
    "schoolId" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "pageNumber" INTEGER,
    "content" TEXT NOT NULL,
    "embedding" DOUBLE PRECISION[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DocumentChunk_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ChatExample" (
    "id" TEXT NOT NULL,
    "schoolId" TEXT NOT NULL,
    "userPrompt" TEXT NOT NULL,
    "expectedResponse" TEXT NOT NULL,
    "category" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ChatExample_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "DocumentChunk_schoolId_fileName_idx" ON "DocumentChunk"("schoolId", "fileName");

-- CreateIndex
CREATE INDEX "ChatExample_schoolId_isActive_idx" ON "ChatExample"("schoolId", "isActive");

-- AddForeignKey
ALTER TABLE "DocumentChunk" ADD CONSTRAINT "DocumentChunk_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES "School"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ChatExample" ADD CONSTRAINT "ChatExample_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES "School"("id") ON DELETE CASCADE ON UPDATE CASCADE;
