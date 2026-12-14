
import { Link } from 'react-router'

function Inicio() {
  return (
    <main className="min-h-screen w-full bg-slate-950 text-white">
      {/* Encabezado */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">
            FITNESS
            <span className="text-emerald-400">
              TRACKER
            </span>
          </h1>

          <span className="rounded-full bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300">
            Tu progreso importa
          </span>
        </div>
      </header>

      {/* Contenido principal */}
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-12 sm:px-6 lg:flex-row lg:items-center lg:gap-12 lg:py-20">

        {/* Presentación */}
        <div className="w-full min-w-0 lg:flex-1">
          <span className="inline-block max-w-full rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-300">
            ENTRENA A TU RITMO
          </span>

          <h2 className="mt-8 max-w-full break-words text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Construye tu mejor
            <span className="block text-emerald-400">
              versión.
            </span>
          </h2>

          <p className="mt-6 max-w-lg break-words text-base leading-relaxed text-slate-300 sm:text-lg">
            Descubre entrenamientos, organiza tus rutinas
            y registra tus avances en un solo lugar.
          </p>

          <div className="mt-8 w-full">
            <Link
              to="/entrenamientos"
              className="inline-flex w-full max-w-full items-center justify-center rounded-xl bg-emerald-400 px-4 py-4 text-center text-sm font-bold text-slate-950 transition hover:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 sm:w-auto sm:px-7 sm:text-base"
            >
              Explorar entrenamientos →
            </Link>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-slate-400">
            Entrenamientos de fuerza, cardio y mucho más.
          </p>
        </div>

        {/* Panel de progreso */}
        <div className="w-full min-w-0 rounded-3xl border border-white/10 bg-slate-900 p-5 shadow-2xl sm:p-8 lg:flex-1">
          <div className="mb-8 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm text-slate-400">
                TU PANEL PERSONAL
              </p>

              <h3 className="mt-2 text-2xl font-bold">
                Mi progreso
              </h3>
            </div>

            <span
              className="shrink-0 text-4xl"
              aria-hidden="true"
            >
              🏋️
            </span>
          </div>

          {/* Progreso */}
          <div className="rounded-2xl bg-slate-800 p-5 sm:p-6">
            <p className="text-sm text-slate-400">
              Entrenamientos completados
            </p>

            <p className="mt-3 text-4xl font-extrabold text-emerald-400">
              0
            </p>

            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Tu progreso comenzará cuando completes
              tu primer entrenamiento.
            </p>
          </div>

          {/* Categorías */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="min-w-0 rounded-2xl bg-slate-800 p-5">
              <span className="text-3xl" aria-hidden="true">
                💪
              </span>

              <p className="mt-3 font-semibold">
                Fuerza
              </p>

              <p className="mt-1 text-sm text-slate-400">
                Desarrolla tu potencia
              </p>
            </div>

            <div className="min-w-0 rounded-2xl bg-slate-800 p-5">
              <span className="text-3xl" aria-hidden="true">
                🏃
              </span>

              <p className="mt-3 font-semibold">
                Cardio
              </p>

              <p className="mt-1 text-sm text-slate-400">
                Mejora tu resistencia
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pie de página */}
      <footer className="border-t border-white/10 px-5 py-6 text-center text-sm text-slate-500">
        Fitness Tracker | Desarrollo Frontend II - PFY2202
      </footer>
    </main>
  )
}

export default Inicio
