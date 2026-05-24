import { prisma } from "@/lib/prisma";

export async function GET() {

  try {

    const total = await prisma.evaluation.count();

    const altos = await prisma.evaluation.count({
      where: {
        riesgo: "ALTO",
      },
    });

    const medios = await prisma.evaluation.count({
      where: {
        riesgo: "MEDIO",
      },
    });

    const bajos = await prisma.evaluation.count({
      where: {
        riesgo: "BAJO",
      },
    });

    return Response.json({
      total,
      altos,
      medios,
      bajos,
    });

  } catch (error) {

    console.error(error);

    return Response.json(
      { error: "Error obteniendo estadísticas" },
      { status: 500 }
    );
  }
}