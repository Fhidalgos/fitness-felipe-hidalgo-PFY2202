export async function obtenerEntrenamientos({ signal } = {}) {
  const respuesta = await fetch(
    `${import.meta.env.BASE_URL}api/entrenamientos`,
    { signal }
  )

  if (!respuesta.ok) {
    throw new Error(
      `No se pudieron cargar los entrenamientos. Código: ${respuesta.status}`
    )
  }

  const datos = await respuesta.json()

  if (!Array.isArray(datos)) {
    throw new Error(
      'La API devolvió un formato de datos incorrecto.'
    )
  }

  return datos
}
