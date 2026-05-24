import { prisma } from "../../../lib/prisma";

export async function GET() {

  const evaluaciones =
    await prisma.evaluation.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

  return Response.json(evaluaciones);
}

export async function POST(request) {

  const body = await request.json();

  const nuevaEvaluacion =
    await prisma.evaluation.create({
      data: {
        estres: body.estres,
        fatiga: body.fatiga,
        horasNocturnas: body.horasNocturnas,
        pausas: body.pausas,
        riesgo: body.riesgo,
        recomendacion: body.recomendacion,
      },
    });

  return Response.json(nuevaEvaluacion);
}