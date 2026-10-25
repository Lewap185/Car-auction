-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_auctions" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "car_id" TEXT NOT NULL,
    "minimum_bid" INTEGER NOT NULL,
    "reserve" INTEGER NOT NULL,
    "begin_date" DATETIME NOT NULL,
    "end_date" DATETIME NOT NULL,
    "closed" BOOLEAN NOT NULL DEFAULT false,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_auctions" ("begin_date", "car_id", "created_at", "end_date", "id", "minimum_bid", "reserve") SELECT "begin_date", "car_id", "created_at", "end_date", "id", "minimum_bid", "reserve" FROM "auctions";
DROP TABLE "auctions";
ALTER TABLE "new_auctions" RENAME TO "auctions";
CREATE UNIQUE INDEX "auctions_car_id_key" ON "auctions"("car_id");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
