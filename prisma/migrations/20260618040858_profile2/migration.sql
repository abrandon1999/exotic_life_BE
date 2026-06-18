/*
  Warnings:

  - A unique constraint covering the columns `[imageId]` on the table `Profile` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `Profile_imageId_key` ON `Profile`(`imageId`);

-- AddForeignKey
ALTER TABLE `Profile` ADD CONSTRAINT `Profile_imageId_fkey` FOREIGN KEY (`imageId`) REFERENCES `Image`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
