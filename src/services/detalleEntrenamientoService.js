import { gql } from '@apollo/client'

export const OBTENER_DETALLE_ENTRENAMIENTO = gql`
  query ObtenerDetalleEntrenamiento($entrenamientoId: Int!) {
    detalleEntrenamiento(entrenamientoId: $entrenamientoId) {
      entrenamientoId
      caloriasEstimadas
      ejercicios {
        nombre
        series
        repeticiones
      }
    }
  }
`
