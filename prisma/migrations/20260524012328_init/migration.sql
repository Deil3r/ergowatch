-- CreateTable
CREATE TABLE "Evaluation" (
    "id" SERIAL NOT NULL,
    "estres" INTEGER NOT NULL,
    "fatiga" INTEGER NOT NULL,
    "horasNocturnas" INTEGER NOT NULL,
    "pausas" INTEGER NOT NULL,
    "riesgo" TEXT NOT NULL,
    "recomendacion" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Evaluation_pkey" PRIMARY KEY ("id")
);
