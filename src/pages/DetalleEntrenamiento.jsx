import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useQuery } from '@apollo/client/react'

import { obtenerEntrenamientos } from '../services/entrenamientosService'
import { OBTENER_DETALLE_ENTRENAMIENTO } from '../services/detalleEntrenamientoService'
import ControlesPlan from '../components/ControlesPlan'

function DetalleEntrenamiento() {
  const { id } = useParams()
  const entrenamientoId = Number(id)

  const idValido =
    Number.isInteger(entrenamientoId) && entrenamientoId > 0

  const [entrenamiento, setEntrenamiento] = useState(null)
  const [cargandoRest, setCargandoRest] = useState(true)
  const [errorRest, setErrorRest] = useState(null)

  // Obtener información general mediante REST
  useEffect(() => {
    const controlador = new AbortController()

    async function cargarEntrenamiento() {
      try {
        const entrenamientos = await obtenerEntrenamientos({
          signal: controlador.signal,
        })

        const encontrado = entrenamientos.find(
          (item) => item.id === entrenamientoId
        )

        if (!controlador.signal.aborted) {
          setEntrenamiento(encontrado ?? null)
          setErrorRest(null)
        }
      } catch (error) {
        if (!controlador.signal.aborted) {
          setErrorRest(error.message)
          setEntrenamiento(null)
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargandoRest(false)
        }
      }
    }

    if (idValido) {
      cargarEntrenamiento()
    }

    return () => controlador.abort()
  }, [entrenamientoId, idValido])

  // Obtener ejercicios y calorías mediante GraphQL
  const {
    loading: cargandoGraphQL,
    error: errorGraphQL,
    data,
  } = useQuery(OBTENER_DETALLE_ENTRENAMIENTO, {
    variables: {
      entrenamientoId: idValido ? entrenamientoId : 0,
    },
    skip: !idValido,
  })

  const detalle = data?.detalleEntrenamiento

  // Identificador inválido
  if (!idValido) {
    return (
      <main className="min-h-screen bg-slate-950 p-8 text-white">
        <h1 className="text-2xl font-bold">
          Identificador de entrenamiento inválido
        </h1>

        <Link
          to="/entrenamientos"
          className="mt-5 inline-block text-emerald-400 underline"
        >
          Volver a entrenamientos
        </Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white sm:px-6">
      <div className="mx-auto max-w-5xl">

        {/* Navegación */}
        <Link
          to="/entrenamientos"
          className="font-semibold text-emerald-400 hover:underline"
        >
          ← Volver a entrenamientos
        </Link>

        {/* Estado de carga */}
        {(cargandoRest || cargandoGraphQL) && (
          <p
            role="status"
            className="mt-10 text-slate-300"
          >
            Cargando detalles del entrenamiento...
          </p>
        )}

        {/* Error de REST */}
        {errorRest && (
          <div
            role="alert"
            className="mt-10 rounded-2xl border border-red-400/30 bg-red-400/10 p-6"
          >
            <h2 className="text-xl font-bold text-red-300">
              Error al cargar el entrenamiento
            </h2>

            <p className="mt-3 text-red-200">
              {errorRest}
            </p>
          </div>
        )}

        {/* Error de GraphQL */}
        {errorGraphQL && (
          <div
            role="alert"
            className="mt-10 rounded-2xl border border-red-400/30 bg-red-400/10 p-6"
          >
            <h2 className="text-xl font-bold text-red-300">
              Error al consultar los ejercicios
            </h2>

            <p className="mt-3 text-red-200">
              {errorGraphQL.message}
            </p>
          </div>
        )}

        {/* Entrenamiento inexistente */}
        {!cargandoRest && !errorRest && !entrenamiento && (
          <p
            role="status"
            className="mt-10 text-slate-300"
          >
            No encontramos el entrenamiento solicitado.
          </p>
        )}

        {/* Información del entrenamiento */}
        {!cargandoRest &&
          !cargandoGraphQL &&
          !errorRest &&
          !errorGraphQL &&
          entrenamiento && (
            <>
              <header className="mt-10">
                <span className="text-sm font-bold uppercase tracking-widest text-emerald-400">
                  {entrenamiento.categoria}
                </span>

                <h1 className="mt-4 text-3xl font-extrabold sm:text-5xl">
                  {entrenamiento.titulo}
                </h1>

                <p className="mt-5 text-lg text-slate-300">
                  {entrenamiento.descripcion}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="rounded-full bg-slate-800 px-4 py-2">
                    {entrenamiento.duracion} minutos
                  </span>

                  <span className="rounded-full bg-slate-800 px-4 py-2">
                    Nivel: {entrenamiento.nivel}
                  </span>
                </div>
              </header>

              {!detalle ? (
                <p
                  role="status"
                  className="mt-10 rounded-2xl bg-slate-900 p-6 text-slate-300"
                >
                  No hay detalles disponibles para este entrenamiento.
                </p>
              ) : (
                <>
                  {/* Calorías y ejercicios */}
                  <section className="mt-10">
                    <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-6">
                      <p className="text-sm font-semibold text-emerald-300">
                        Calorías estimadas
                      </p>

                      <p className="mt-2 text-4xl font-extrabold text-emerald-400">
                        {detalle.caloriasEstimadas} kcal
                      </p>

                      <p className="mt-2 text-sm text-slate-400">
                        Valor referencial para esta rutina.
                      </p>
                    </div>

                    <h2 className="mt-10 text-2xl font-bold">
                      Ejercicios de la rutina
                    </h2>

                    <div className="mt-6 grid gap-5 md:grid-cols-2">
                      {detalle.ejercicios.map((ejercicio) => (
                        <article
                          key={ejercicio.nombre}
                          className="rounded-2xl border border-white/10 bg-slate-900 p-6"
                        >
                          <h3 className="text-xl font-bold">
                            {ejercicio.nombre}
                          </h3>

                          <div className="mt-4 space-y-2 text-slate-300">
                            <p>
                              <strong>Series:</strong>{' '}
                              {ejercicio.series}
                            </p>

                            <p>
                              <strong>Repeticiones:</strong>{' '}
                              {ejercicio.repeticiones}
                            </p>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>

                  {/* Registro y seguimiento del entrenamiento */}
                  <ControlesPlan
                    key={entrenamientoId}
                    entrenamientoId={entrenamientoId}
                  />
                </>
              )}
            </>
          )}
      </div>
    </main>
  )
}

export default DetalleEntrenamiento
