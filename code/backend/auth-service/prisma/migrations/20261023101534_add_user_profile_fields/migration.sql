/*
  Adds the required columns `username`, `first_name` and `last_name` to `users`.

  Existing rows are backfilled so this migration also applies to databases that
  already contain users (local dev databases, the Docker `auth-data` volume):
  - `username`   = the part of the email before the "@"
  - `first_name` = '' (empty)
  - `last_name`  = '' (empty)
*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_users" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "username" TEXT NOT NULL,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'USER',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);
INSERT INTO "new_users" ("created_at", "email", "id", "password_hash", "role", "updated_at", "username", "first_name", "last_name") SELECT "created_at", "email", "id", "password_hash", "role", "updated_at", substr("email", 1, instr("email", '@') - 1), '', '' FROM "users";
DROP TABLE "users";
ALTER TABLE "new_users" RENAME TO "users";
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
