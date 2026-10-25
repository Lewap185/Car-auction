/*
  Warnings:

  - You are about to drop the column `make` on the `cars` table. All the data in the column will be lost.
  - You are about to drop the column `price` on the `cars` table. All the data in the column will be lost.
  - Added the required column `brand` to the `cars` table without a default value. This is not possible if the table is not empty.
  - Added the required column `description` to the `cars` table without a default value. This is not possible if the table is not empty.
  - Added the required column `estimated_value` to the `cars` table without a default value. This is not possible if the table is not empty.
  - Added the required column `history` to the `cars` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `cars` table without a default value. This is not possible if the table is not empty.
  - Added the required column `user_id` to the `cars` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_cars" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "brand" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "mileage" INTEGER NOT NULL,
    "estimated_value" REAL NOT NULL,
    "description" TEXT NOT NULL,
    "history" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_cars" ("color", "created_at", "id", "mileage", "model", "year") SELECT "color", "created_at", "id", "mileage", "model", "year" FROM "cars";
DROP TABLE "cars";
ALTER TABLE "new_cars" RENAME TO "cars";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
