/*
  Warnings:

  - You are about to drop the column `variableId` on the `Nodes` table. All the data in the column will be lost.
  - You are about to alter the column `variable` on the `Nodes` table. The data in that column could be lost. The data in that column will be cast from `String` to `Int`.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Nodes" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "variable" INTEGER NOT NULL,
    "lat" REAL NOT NULL,
    "long" REAL NOT NULL,
    "gatewayId" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Nodes_gatewayId_fkey" FOREIGN KEY ("gatewayId") REFERENCES "Gateway" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Nodes" ("createdAt", "gatewayId", "id", "lat", "long", "name", "updatedAt", "variable") SELECT "createdAt", "gatewayId", "id", "lat", "long", "name", "updatedAt", "variable" FROM "Nodes";
DROP TABLE "Nodes";
ALTER TABLE "new_Nodes" RENAME TO "Nodes";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
