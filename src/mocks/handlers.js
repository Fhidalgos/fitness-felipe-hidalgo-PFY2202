import { http, HttpResponse } from 'msw/http'
import { graphql } from 'msw/graphql'

import { entrenamientos } from './entrenamientos'
import { detallesEntrenamientos } from './detallesEntrenamientos'

// Endpoint de nuestra API GraphQL simulada
const apiGraphQL = graphql.link('*/graphql')

export const handlers = [
  // REST: obtener todos los entrenamientos
  http.get('*/api/entrenamientos', () => {
    return HttpResponse.json(entrenamientos)
  }),

  // REST: obtener un entrenamiento por ID
  http.get('*/api/entrenamientos/:id', ({ params }) => {
    const id = Number(params.id)

    const entrenamiento = entrenamientos.find(
      (item) => item.id === id
    )

    if (!entrenamiento) {
      return HttpResponse.json(
        { mensaje: 'Entrenamiento no encontrado' },
        { status: 404 }
      )
    }

    return HttpResponse.json(entrenamiento)
  }),

  // GraphQL: obtener los detalles de un entrenamiento
  apiGraphQL.query(
    'ObtenerDetalleEntrenamiento',
    ({ variables }) => {
      const entrenamientoId = Number(
        variables.entrenamientoId
      )

      const detalle = detallesEntrenamientos.find(
        (item) => item.entrenamientoId === entrenamientoId
      )

      return HttpResponse.json({
        data: {
          detalleEntrenamiento: detalle ?? null
        }
      })
    }
  )
]
