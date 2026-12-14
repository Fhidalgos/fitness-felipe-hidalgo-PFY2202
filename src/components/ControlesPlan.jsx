import { useState } from 'react'

import {
  obtenerPlan,
  agregarEntrenamiento,
  cambiarEstadoEntrenamiento,
  quitarEntrenamiento,
} from '../services/planService'

function ControlesPlan({ entrenamientoId }) {
  const [plan, setPlan] = useState(obtenerPlan)
  const [mensaje, setMensaje] = useState('')

  const registro = plan.find(
    (item) => item.id === entrenamientoId
  )

  function ejecutarAccion(accion, mensajeExito) {
    try {
      const nuevoPlan = accion(entrenamientoId)

      setPlan(nuevoPlan)
      setMensaje(mensajeExito)
    } catch {
      setMensaje(
        'No se pudieron guardar los cambios. Intenta nuevamente.'
      )
    }
  }

  return (
    <section
      aria-label="Seguimiento del entrenamiento"
      className="mt-10 rounded-2xl border border-white/10 bg-slate-900 p-6"
    >
      <h2 className="text-2xl font-bold">
        Mi seguimiento
      </h2>

      <p className="mt-3 text-slate-300">
        Agrega este entrenamiento a tu plan y registra
        cuando lo hayas completado.
      </p>

      {!registro ? (
        <button
          type="button"
          onClick={() =>
            ejecutarAccion(
              agregarEntrenamiento,
              'Entrenamiento agregado a tu plan.'
            )
          }
          className="mt-6 rounded-xl bg-emerald-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-emerald-300"
        >
          Agregar a mi plan
        </button>
      ) : (
        <div className="mt-6">
          <p className="font-semibold text-emerald-300">
            Estado: {registro.completado ? 'Completado' : 'Pendiente'}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                ejecutarAccion(
                  cambiarEstadoEntrenamiento,
                  'Estado del entrenamiento actualizado.'
                )
              }
              className="rounded-xl bg-emerald-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-emerald-300"
            >
              {registro.completado
                ? 'Marcar como pendiente'
                : 'Marcar como completado'}
            </button>

            <button
              type="button"
              onClick={() =>
                ejecutarAccion(
                  quitarEntrenamiento,
                  'Entrenamiento eliminado de tu plan.'
                )
              }
              className="rounded-xl border border-red-400/40 px-5 py-3 font-semibold text-red-300 transition hover:bg-red-400/10"
            >
              Quitar de mi plan
            </button>
          </div>
        </div>
      )}

      {mensaje && (
        <p role="status" className="mt-5 text-sm text-slate-300">
          {mensaje}
        </p>
      )}
    </section>
  )
}

export default ControlesPlan
