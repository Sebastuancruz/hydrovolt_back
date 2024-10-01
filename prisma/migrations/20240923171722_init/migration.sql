/*
  Warnings:

  - Added the required column `variable` to the `Nodes` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Nodes" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "variable" TEXT NOT NULL,
    "variableId" INTEGER NOT NULL,
    "lat" REAL NOT NULL,
    "long" REAL NOT NULL,
    "gatewayId" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Nodes_gatewayId_fkey" FOREIGN KEY ("gatewayId") REFERENCES "Gateway" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Nodes" ("createdAt", "gatewayId", "id", "lat", "long", "name", "updatedAt", "variableId") SELECT "createdAt", "gatewayId", "id", "lat", "long", "name", "updatedAt", "variableId" FROM "Nodes";
DROP TABLE "Nodes";
ALTER TABLE "new_Nodes" RENAME TO "Nodes";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
