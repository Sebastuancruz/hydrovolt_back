-- CreateTable
CREATE TABLE "User" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "_GatewayToUser" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_GatewayToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "Gateway" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_GatewayToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "_GatewayToUser_AB_unique" ON "_GatewayToUser"("A", "B");

-- CreateIndex
CREATE INDEX "_GatewayToUser_B_index" ON "_GatewayToUser"("B");
