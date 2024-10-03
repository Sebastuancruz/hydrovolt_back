-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Variables" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "description" TEXT NOT NULL,
    "stauts" BOOLEAN NOT NULL DEFAULT true
);
INSERT INTO "new_Variables" ("description", "id") SELECT "description", "id" FROM "Variables";
DROP TABLE "Variables";
ALTER TABLE "new_Variables" RENAME TO "Variables";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
