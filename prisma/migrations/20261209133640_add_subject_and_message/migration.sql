/*
  Warnings:

  - You are about to drop the column `auteur` on the `message` table. All the data in the column will be lost.
  - You are about to drop the column `contenu` on the `message` table. All the data in the column will be lost.
  - You are about to drop the column `nom` on the `subject` table. All the data in the column will be lost.
  - Added the required column `content` to the `Message` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Message` table without a default value. This is not possible if the table is not empty.
  - Added the required column `hours` to the `Subject` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Subject` table without a default value. This is not possible if the table is not empty.
  - Made the column `teacherId` on table `subject` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX `Subject_teacherId_fkey` ON `subject`;

-- AlterTable
ALTER TABLE `message` DROP COLUMN `auteur`,
    DROP COLUMN `contenu`,
    ADD COLUMN `content` TEXT NOT NULL,
    ADD COLUMN `subjectId` INTEGER NULL,
    ADD COLUMN `teacherId` INTEGER NULL,
    ADD COLUMN `title` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `subject` DROP COLUMN `nom`,
    ADD COLUMN `description` TEXT NULL,
    ADD COLUMN `hours` INTEGER NOT NULL,
    ADD COLUMN `title` VARCHAR(191) NOT NULL,
    MODIFY `teacherId` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `Subject` ADD CONSTRAINT `Subject_teacherId_fkey` FOREIGN KEY (`teacherId`) REFERENCES `Teacher`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Message` ADD CONSTRAINT `Message_teacherId_fkey` FOREIGN KEY (`teacherId`) REFERENCES `Teacher`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Message` ADD CONSTRAINT `Message_subjectId_fkey` FOREIGN KEY (`subjectId`) REFERENCES `Subject`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
