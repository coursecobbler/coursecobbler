-- CreateEnum
CREATE TYPE "InteractionType" AS ENUM ('CHOICE', 'TRUE_FALSE', 'REQUIRED_READING');

-- AlterTable
ALTER TABLE "episodes" ADD COLUMN     "passing_score" INTEGER;

-- CreateTable
CREATE TABLE "interactions" (
    "id" TEXT NOT NULL,
    "episode_id" TEXT NOT NULL,
    "time" DOUBLE PRECISION NOT NULL,
    "type" "InteractionType" NOT NULL,
    "config" JSONB NOT NULL,
    "required" BOOLEAN NOT NULL DEFAULT true,
    "scored" BOOLEAN NOT NULL DEFAULT false,
    "points" DOUBLE PRECISION NOT NULL DEFAULT 1,
    "source" TEXT NOT NULL DEFAULT 'author',
    "status" TEXT NOT NULL DEFAULT 'approved',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "interactions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "interactions_episode_id_idx" ON "interactions"("episode_id");

-- AddForeignKey
ALTER TABLE "interactions" ADD CONSTRAINT "interactions_episode_id_fkey" FOREIGN KEY ("episode_id") REFERENCES "episodes"("id") ON DELETE CASCADE ON UPDATE CASCADE;
