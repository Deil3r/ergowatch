"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function Home() {

  const [stats, setStats] = useState({
    total: 0,
    altos: 0,
    medios: 0,
    bajos: 0,
  });

  const cargarStats = async () => {

    const response =
      await fetch("/api/stats");

    const data =
      await response.json();

    setStats(data);
  };

  useEffect(() => {
    cargarStats();
  }, []);

  const data = [
    {
      name: "Alto",
      cantidad: stats.altos,
    },
    {
      name: "Medio",
      cantidad: stats.medios,
    },
    {
      name: "Bajo",
      cantidad: stats.bajos,
    },
  ];

  const COLORS = [
    "#ef4444",
    "#eab308",
    "#22c55e",
  ];

  return (

    <div className="min-h-screen bg-zinc-950 text-white p-10">

{/* HEADER */}

<div className="mb-10">

  <h1 className="text-5xl font-bold text-cyan-400 mb-4">
    ErgoWatch Dashboard
  </h1>

  <p className="text-zinc-400 text-lg">
    Monitoreo ergonómico y psicosocial inteligente
  </p>

  <div className="mt-6">

    <Link
      href="/evaluacion"
      className="bg-cyan-500 hover:bg-cyan-400 transition px-6 py-4 rounded-2xl font-bold text-black inline-block"
    >
      Ir a Evaluación
    </Link>

  </div>

</div>
      {/* KPIS */}
      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

          <p className="text-zinc-400 mb-2">
            Evaluaciones Totales
          </p>

          <h2 className="text-5xl font-bold text-cyan-400">
            {stats.total}
          </h2>

        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

          <p className="text-zinc-400 mb-2">
            Riesgo Alto
          </p>

          <h2 className="text-5xl font-bold text-red-400">
            {stats.altos}
          </h2>

        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

          <p className="text-zinc-400 mb-2">
            Riesgo Medio
          </p>

          <h2 className="text-5xl font-bold text-yellow-400">
            {stats.medios}
          </h2>

        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

          <p className="text-zinc-400 mb-2">
            Riesgo Bajo
          </p>

          <h2 className="text-5xl font-bold text-green-400">
            {stats.bajos}
          </h2>

        </div>

      </div>

      {/* GRAFICAS */}
      <div className="grid md:grid-cols-2 gap-8">

        {/* BARCHART */}
        <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

          <h2 className="text-2xl font-bold mb-6 text-cyan-400">
            Distribución de Riesgos
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <BarChart data={data}>

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="cantidad" fill="#06b6d4" />

            </BarChart>

          </ResponsiveContainer>

        </div>

        {/* PIECHART */}
        <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

          <h2 className="text-2xl font-bold mb-6 text-cyan-400">
            Proporción de Riesgos
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <PieChart>

              <Pie
                data={data}
                dataKey="cantidad"
                nameKey="name"
                outerRadius={100}
                label
              >

                {data.map((entry, index) => (

                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />

                ))}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}