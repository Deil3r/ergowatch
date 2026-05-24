-- CreateTable
CREATE TABLE "Evaluation" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "estres" INTEGER NOT NULL,
    "fatiga" INTEGER NOT NULL,
    "horasNocturnas" INTEGER NOT NULL,
    "pausas" INTEGER NOT NULL,
    "riesgo" TEXT NOT NULL,
    "recomendacion" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
