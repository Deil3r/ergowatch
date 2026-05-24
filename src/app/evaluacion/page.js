"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Evaluacion() {

  const [estres, setEstres] = useState(0);
  const [fatiga, setFatiga] = useState(0);
  const [horasNocturnas, setHorasNocturnas] = useState(0);
  const [pausas, setPausas] = useState(0);

  const [riesgo, setRiesgo] = useState("");
  const [recomendacion, setRecomendacion] = useState("");

  const [historial, setHistorial] = useState([]);

  // CARGAR HISTORIAL
  const cargarEvaluaciones = async () => {

    const response =
      await fetch("/api/evaluaciones");

    const data = await response.json();

    setHistorial(data);
  };

  useEffect(() => {
    cargarEvaluaciones();
  }, []);

  // GENERAR PDF

  const generarPDF = () => {

    const doc = new jsPDF();

    doc.setFontSize(22);

    doc.text(
      "Reporte Ergonomico - ErgoWatch AI",
      20,
      20
    );

    doc.setFontSize(12);

    doc.text(
      `Fecha: ${new Date().toLocaleDateString()}`,
      20,
      35
    );

    doc.text(
      `Total Evaluaciones: ${totalEvaluaciones}`,
      20,
      45
    );

    doc.text(
      `Riesgos Altos: ${riesgosAltos}`,
      20,
      55
    );

    doc.text(
      `Riesgos Medios: ${riesgosMedios}`,
      20,
      65
    );

    doc.text(
      `Riesgos Bajos: ${riesgosBajos}`,
      20,
      75
    );

    autoTable(doc, {

      startY: 90,

      head: [[
        "Estrés",
        "Fatiga",
        "Horas Nocturnas",
        "Pausas",
        "Riesgo",
      ]],

      body: historial.map((item) => [

        item.estres,
        item.fatiga,
        item.horasNocturnas,
        item.pausas,
        item.riesgo,

      ]),
    });

    doc.save("Reporte-ErgoWatch.pdf");
  };

  // EVALUACION
  const evaluarRiesgo = async () => {

    if (
      estres <= 0 ||
      fatiga <= 0 ||
      horasNocturnas < 0 ||
      pausas < 0
    ) {

      alert(
        "Ingrese valores válidos mayores a cero."
      );

      return;
    }

    if (
      estres > 10 ||
      fatiga > 10
    ) {

      alert(
        "Estrés y fatiga deben estar entre 1 y 10."
      );

      return;
    }

    let nivelRiesgo = "";
    let textoRecomendacion = "";

// SISTEMA DE PUNTAJE INTELIGENTE

let puntaje = 0;

// ESTRES
puntaje += estres;

// FATIGA
puntaje += fatiga;

// HORAS NOCTURNAS
puntaje += horasNocturnas;

// LAS PAUSAS REDUCEN RIESGO
puntaje -= pausas;

// RIESGO ALTO
if (puntaje >= 20) {

  nivelRiesgo = "ALTO";

  textoRecomendacion =
    "Se recomienda intervención ergonómica inmediata, reducción de carga laboral nocturna y descanso compensatorio.";
}

// RIESGO MEDIO
else if (puntaje >= 10) {

  nivelRiesgo = "MEDIO";

  textoRecomendacion =
    "Se recomienda monitoreo preventivo, pausas activas frecuentes y seguimiento ergonómico.";
}

// RIESGO BAJO
else {

  nivelRiesgo = "BAJO";

  textoRecomendacion =
    "El operador presenta condiciones ergonómicas estables.";
}

    setRiesgo(nivelRiesgo);
    setRecomendacion(textoRecomendacion);

    // SQLITE
    await fetch("/api/evaluaciones", {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        estres,
        fatiga,
        horasNocturnas,
        pausas,
        riesgo: nivelRiesgo,
        recomendacion: textoRecomendacion,
      }),
    });

    cargarEvaluaciones();
  };

  // CONTADORES

  const totalEvaluaciones =
    historial.length;

  const riesgosAltos =
    historial.filter(
      (item) => item.riesgo === "ALTO"
    ).length;

  const riesgosMedios =
    historial.filter(
      (item) => item.riesgo === "MEDIO"
    ).length;

  const riesgosBajos =
    historial.filter(
      (item) => item.riesgo === "BAJO"
    ).length;

  // GRAFICA

  const chartData = useMemo(() => [

    {
      name: "Altos",
      value: riesgosAltos,
    },

    {
      name: "Medios",
      value: riesgosMedios,
    },

    {
      name: "Bajos",
      value: riesgosBajos,
    },

  ], [
    riesgosAltos,
    riesgosMedios,
    riesgosBajos,
  ]);

  const COLORS = [
    "#ef4444",
    "#facc15",
    "#22c55e",
  ];

  const colorRiesgo =
    riesgo === "ALTO"
      ? "text-red-400"
      : riesgo === "MEDIO"
      ? "text-yellow-400"
      : "text-green-400";

  return (

    <div className="min-h-screen bg-zinc-950 text-white p-10">

{/* HEADER */}

<div className="mb-12 flex justify-between items-center">

  <div>

    <h1 className="text-6xl font-black text-cyan-400 mb-4">
      ErgoWatch AI
    </h1>

    <p className="text-zinc-400 text-lg">
      Plataforma inteligente de monitoreo ergonómico
      y psicosocial basada en ISO 45001.
    </p>

    <div className="mt-6">

      <Link
        href="/"
        className="bg-cyan-500 hover:bg-cyan-400 transition px-6 py-4 rounded-2xl font-bold text-black inline-block"
      >
        Volver al Dashboard
      </Link>

    </div>

  </div>

  <button
    onClick={generarPDF}
    className="bg-green-500 hover:bg-green-400 transition px-6 py-4 rounded-2xl font-bold text-black"
  >
    Generar Reporte PDF
  </button>

</div>

      {/* DASHBOARD */}

      <div className="grid md:grid-cols-4 gap-6 mb-12">

        <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

          <h2 className="text-zinc-400 mb-2">
            Total Evaluaciones
          </h2>

          <p className="text-5xl font-black text-cyan-400">
            {totalEvaluaciones}
          </p>

        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

          <h2 className="text-zinc-400 mb-2">
            Riesgo Alto
          </h2>

          <p className="text-5xl font-black text-red-400">
            {riesgosAltos}
          </p>

        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

          <h2 className="text-zinc-400 mb-2">
            Riesgo Medio
          </h2>

          <p className="text-5xl font-black text-yellow-400">
            {riesgosMedios}
          </p>

        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

          <h2 className="text-zinc-400 mb-2">
            Riesgo Bajo
          </h2>

          <p className="text-5xl font-black text-green-400">
            {riesgosBajos}
          </p>

        </div>

      </div>

      {/* GRAFICA */}

      <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8 mb-12">

        <h2 className="text-3xl font-bold mb-6 text-cyan-400">
          Distribución de Riesgos
        </h2>

        <div className="w-full h-[400px]">

          <ResponsiveContainer>

            <PieChart>

              <Pie
                data={chartData}
                dataKey="value"
                outerRadius={140}
                label
              >

                {chartData.map((entry, index) => (

                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />

                ))}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* FORMULARIO */}

      <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8 mb-12">

        <h2 className="text-3xl font-bold mb-8 text-cyan-400">
          Nueva Evaluación
        </h2>

        <div className="grid gap-6 max-w-2xl">

          <div>

            <label className="block mb-2 text-zinc-300">
              Nivel de Estrés (1-10)
            </label>

            <input
              type="number"
              min="1"
              max="10"
              className="w-full p-4 rounded-2xl bg-zinc-950 border border-zinc-700"
              onChange={(e) =>
                setEstres(Number(e.target.value))
              }
            />

          </div>

          <div>

            <label className="block mb-2 text-zinc-300">
              Fatiga Visual (1-10)
            </label>

            <input
              type="number"
              min="1"
              max="10"
              className="w-full p-4 rounded-2xl bg-zinc-950 border border-zinc-700"
              onChange={(e) =>
                setFatiga(Number(e.target.value))
              }
            />

          </div>

          <div>

            <label className="block mb-2 text-zinc-300">
              Horas Nocturnas
            </label>

            <input
              type="number"
              className="w-full p-4 rounded-2xl bg-zinc-950 border border-zinc-700"
              onChange={(e) =>
                setHorasNocturnas(Number(e.target.value))
              }
            />

          </div>

          <div>

            <label className="block mb-2 text-zinc-300">
              Cantidad de Pausas Activas
            </label>

            <input
              type="number"
              className="w-full p-4 rounded-2xl bg-zinc-950 border border-zinc-700"
              onChange={(e) =>
                setPausas(Number(e.target.value))
              }
            />

          </div>

          <button
            onClick={evaluarRiesgo}
            className="bg-cyan-500 hover:bg-cyan-400 transition p-4 rounded-2xl font-bold text-black text-lg"
          >
            Evaluar Riesgo
          </button>

        </div>

      </div>

      {/* RESULTADO */}

      {riesgo && (

        <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8 mb-12">

          <h2 className="text-3xl font-bold mb-4">
            Resultado de Evaluación
          </h2>

          <p className={`text-6xl font-black mb-6 ${colorRiesgo}`}>
            {riesgo}
          </p>

          <div className="bg-zinc-800 p-6 rounded-2xl">

            <h3 className="text-2xl font-bold mb-4 text-cyan-400">
              Recomendación Automática
            </h3>

            <p className="text-zinc-300 leading-8 text-lg">
              {recomendacion}
            </p>

          </div>

        </div>

      )}

      {/* HISTORIAL */}

      <div>

        <h2 className="text-4xl font-black mb-8 text-cyan-400">
          Historial Persistente
        </h2>

        <div className="grid gap-4">

          {historial.map((item) => (

            <div
              key={item.id}
              className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl"
            >

              <div className="flex justify-between items-center">

                <div className="space-y-2">

                  <p>
                    Estrés: {item.estres}
                  </p>

                  <p>
                    Fatiga: {item.fatiga}
                  </p>

                  <p>
                    Horas nocturnas: {item.horasNocturnas}
                  </p>

                  <p>
                    Pausas activas: {item.pausas}
                  </p>

                </div>

                <div>

                  <p
                    className={
                      item.riesgo === "ALTO"
                        ? "text-red-400 text-4xl font-black"
                        : item.riesgo === "MEDIO"
                        ? "text-yellow-400 text-4xl font-black"
                        : "text-green-400 text-4xl font-black"
                    }
                  >
                    {item.riesgo}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}