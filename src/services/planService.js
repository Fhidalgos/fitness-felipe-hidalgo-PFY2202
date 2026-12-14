const CLAVE_PLAN = 'fitness-tracker-plan'

// Obtener los entrenamientos registrados
export function obtenerPlan() {
  try {
    const datos = localStorage.getItem(CLAVE_PLAN)
    const plan = datos ? JSON.parse(datos) : []

    return Array.isArray(plan) ? plan : []
  } catch {
    return []
  }
}

// Agregar un entrenamiento al plan
export function agregarEntrenamiento(id) {
  const plan = obtenerPlan()

  if (plan.some((item) => item.id === id)) {
    return plan
  }

  const nuevoPlan = [
    ...plan,
    {
      id,
      completado: false,
    },
  ]

  localStorage.setItem(CLAVE_PLAN, JSON.stringify(nuevoPlan))

  return nuevoPlan
}

// Cambiar el estado de un entrenamiento
export function cambiarEstadoEntrenamiento(id) {
  const nuevoPlan = obtenerPlan().map((item) =>
    item.id === id
      ? { ...item, completado: !item.completado }
      : item
  )

  localStorage.setItem(CLAVE_PLAN, JSON.stringify(nuevoPlan))

  return nuevoPlan
}

// Eliminar un entrenamiento del plan
export function quitarEntrenamiento(id) {
  const nuevoPlan = obtenerPlan().filter(
    (item) => item.id !== id
  )

  localStorage.setItem(CLAVE_PLAN, JSON.stringify(nuevoPlan))

  return nuevoPlan
}

// Obtener el resumen de progreso
export function obtenerResumen() {
  const plan = obtenerPlan()

  const completados = plan.filter(
    (item) => item.completado
  ).length

  return {
    total: plan.length,
    completados,
    pendientes: plan.length - completados,
  }
}
