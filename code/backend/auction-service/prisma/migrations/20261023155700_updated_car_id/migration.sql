/*
  Warnings:

  - A unique constraint covering the columns `[car_id]` on the table `auctions` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "auctions_car_id_key" ON "auctions"("car_id");
