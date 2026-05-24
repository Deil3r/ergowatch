import Link from "next/link";

export default function Home() {

  return (

    <div className="min-h-screen bg-zinc-950 text-white flex">

      {/* SIDEBAR */}
      <aside className="w-72 bg-zinc-900 border-r border-zinc-800 p-8">

        <h1 className="text-4xl font-bold text-cyan-400 mb-12">
          ErgoWatch
        </h1>

        <nav className="flex flex-col gap-5">

          <Link
            href="/"
            className="bg-cyan-500 text-black font-bold p-4 rounded-2xl hover:bg-cyan-400 transition"
          >
            Dashboard
          </Link>

          <Link
            href="/evaluacion"
            className="bg-zinc-800 p-4 rounded-2xl hover:bg-zinc-700 transition"
          >
            Nueva Evaluación
          </Link>

          <button className="bg-zinc-800 p-4 rounded-2xl hover:bg-zinc-700 transition text-left">
            Historial
          </button>

          <button className="bg-zinc-800 p-4 rounded-2xl hover:bg-zinc-700 transition text-left">
            Alertas
          </button>

        </nav>

      </aside>

      {/* MAIN */}
      <main className="flex-1 p-10">

        {/* HEADER */}
        <div className="mb-10">

          <h2 className="text-5xl font-bold mb-3">
            Dashboard Inteligente
          </h2>

          <p className="text-zinc-400 text-lg">
            Monitoreo ergonómico y psicosocial basado en ISO 45001.
          </p>

        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* CARD 1 */}
          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl">

            <p className="text-zinc-400 mb-3">
              Estrés Promedio
            </p>

            <h3 className="text-6xl font-bold text-red-400">
              7.8
            </h3>

          </div>

          {/* CARD 2 */}
          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl">

            <p className="text-zinc-400 mb-3">
              Fatiga Visual
            </p>

            <h3 className="text-6xl font-bold text-yellow-400">
              8.1
            </h3>

          </div>

          {/* CARD 3 */}
          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl">

            <p className="text-zinc-400 mb-3">
              Riesgo General
            </p>

            <h3 className="text-6xl font-bold text-cyan-400">
              ALTO
            </h3>

          </div>

        </div>

        {/* ALERTA */}
        <div className="mt-10 bg-red-500/10 border border-red-500 p-8 rounded-3xl">

          <h3 className="text-3xl font-bold text-red-400 mb-4">
            Alerta Crítica Detectada
          </h3>

          <p className="text-zinc-300 text-lg leading-8">
            Se detectó sobrecarga laboral en operadores nocturnos.
            Se recomienda aplicar pausas activas y descanso compensatorio.
          </p>

        </div>

        {/* RESUMEN */}
        <div className="mt-10 grid md:grid-cols-2 gap-6">

          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">

            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              Operadores Críticos
            </h3>

            <ul className="space-y-3 text-zinc-300">

              <li>
                • Técnico 01 — Riesgo ALTO
              </li>

              <li>
                • Técnico 02 — Riesgo MEDIO
              </li>

              <li>
                • Técnico 03 — Riesgo ALTO
              </li>

            </ul>

          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">

            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              Métricas ISO 45001
            </h3>

            <ul className="space-y-3 text-zinc-300">

              <li>
                • Cumplimiento de pausas: 68%
              </li>

              <li>
                • Fatiga controlada: 54%
              </li>

              <li>
                • Riesgo ergonómico: ALTO
              </li>

            </ul>

          </div>

        </div>

      </main>

    </div>
  );
}