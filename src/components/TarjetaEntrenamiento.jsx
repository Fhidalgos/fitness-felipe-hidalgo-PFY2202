import { Link } from 'react-router'

function TarjetaEntrenamiento({ entrenamiento }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-lg transition hover:border-emerald-400/40">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-300">
          {entrenamiento.categoria}
        </span>

        <span className="text-sm text-slate-400">
          {entrenamiento.duracion} min
        </span>
      </div>

      <h2 className="text-xl font-bold text-white">
        {entrenamiento.titulo}
      </h2>

      <p className="mt-3 flex-1 leading-relaxed text-slate-300">
        {entrenamiento.descripcion}
      </p>

      <div className="mt-6 border-t border-white/10 pt-4">
        <p className="text-sm text-slate-400">
          Nivel:{' '}
          <span className="font-semibold text-emerald-300">
            {entrenamiento.nivel}
          </span>
        </p>

        <Link
          to={`/entrenamientos/${entrenamiento.id}`}
          className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-emerald-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-emerald-300"
        >
          Ver detalles
        </Link>
      </div>
    </article>
  )
}

export default TarjetaEntrenamiento
