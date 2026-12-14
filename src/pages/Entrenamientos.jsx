import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import TarjetaEntrenamiento from '../components/TarjetaEntrenamiento'
import { obtenerEntrenamientos } from '../services/entrenamientosService'

function Entrenamientos() {
  const [entrenamientos, setEntrenamientos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    const controlador = new AbortController()

    async function cargarEntrenamientos() {
      try {
        const datos = await obtenerEntrenamientos({
          signal: controlador.signal,
        })

        if (!controlador.signal.aborted) {
          setEntrenamientos(datos)
        }
      } catch (errorCarga) {
        if (!controlador.signal.aborted) {
          setError(errorCarga.message)
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false)
        }
      }
    }

    cargarEntrenamientos()

    return () => controlador.abort()
  }, [intento])

  function reintentar() {
    setCargando(true)
    setError(null)
    setIntento((actual) => actual + 1)
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/"
          className="text-sm font-semibold text-emerald-400 hover:underline"
        >
          ← Volver al inicio
        </Link>

        <header className="mt-8">
          <span className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Fitness Tracker
          </span>

          <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Explora tus entrenamientos
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            Descubre rutinas de fuerza, cardio, movilidad
            y entrenamiento funcional.
          </p>
        </header>

        {cargando && (
          <div
            role="status"
            className="mt-10 rounded-2xl bg-slate-900 p-8 text-slate-300"
          >
            Cargando entrenamientos...
          </div>
        )}

        {!cargando && error && (
          <div
            role="alert"
            className="mt-10 rounded-2xl border border-red-400/30 bg-red-400/10 p-6"
          >
            <h2 className="text-xl font-bold text-red-300">
              No pudimos cargar los entrenamientos
            </h2>

            <p className="mt-3 text-red-200">{error}</p>

            <button
              type="button"
              onClick={reintentar}
              className="mt-5 rounded-xl bg-red-300 px-5 py-3 font-semibold text-slate-950 hover:bg-red-200"
            >
              Reintentar
            </button>
          </div>
        )}

        {!cargando && !error && entrenamientos.length === 0 && (
          <p
            role="status"
            className="mt-10 rounded-2xl bg-slate-900 p-8 text-slate-300"
          >
            No hay entrenamientos disponibles por ahora.
          </p>
        )}

        {!cargando && !error && entrenamientos.length > 0 && (
          <section
            aria-label="Listado de entrenamientos"
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {entrenamientos.map((entrenamiento) => (
              <TarjetaEntrenamiento
                key={entrenamiento.id}
                entrenamiento={entrenamiento}
              />
            ))}
          </section>
        )}
      </div>
    </main>
  )
}

export default Entrenamientos
