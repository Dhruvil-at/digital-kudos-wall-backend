/*
  Warnings:

  - You are about to drop the column `recipientname` on the `Kudos` table. All the data in the column will be lost.
  - You are about to drop the column `teamname` on the `Kudos` table. All the data in the column will be lost.
  - Added the required column `recipientName` to the `Kudos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `teamName` to the `Kudos` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Kudos" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "teamName" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "recipientName" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "senderId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Kudos" ("category", "createdAt", "id", "message", "senderId", "updatedAt") SELECT "category", "createdAt", "id", "message", "senderId", "updatedAt" FROM "Kudos";
DROP TABLE "Kudos";
ALTER TABLE "new_Kudos" RENAME TO "Kudos";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
