/*
  Warnings:

  - You are about to drop the column `dateTime` on the `NodeMonitoring` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_NodeMonitoring" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nodeId" INTEGER NOT NULL,
    "measurement" REAL NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "NodeMonitoring_nodeId_fkey" FOREIGN KEY ("nodeId") REFERENCES "Nodes" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_NodeMonitoring" ("createdAt", "id", "measurement", "nodeId", "updatedAt") SELECT "createdAt", "id", "measurement", "nodeId", "updatedAt" FROM "NodeMonitoring";
DROP TABLE "NodeMonitoring";
ALTER TABLE "new_NodeMonitoring" RENAME TO "NodeMonitoring";
CREATE UNIQUE INDEX "NodeMonitoring_nodeId_key" ON "NodeMonitoring"("nodeId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
