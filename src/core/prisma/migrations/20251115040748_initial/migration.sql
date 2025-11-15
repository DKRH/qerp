-- AlterTable
ALTER TABLE "User" ADD COLUMN     "file_avatar" TEXT,
ADD COLUMN     "isAdult" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "isOnline" BOOLEAN DEFAULT false,
ADD COLUMN     "location" JSONB,
ADD COLUMN     "refreshToken" TEXT;
