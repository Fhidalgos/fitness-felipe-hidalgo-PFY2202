import { beforeEach, describe, expect, test } from '@jest/globals'

import {
  obtenerPlan,
  agregarEntrenamiento,
  cambiarEstadoEntrenamiento,
  quitarEntrenamiento,
  obtenerResumen,
} from './planService'

describe('Servicio de seguimiento de entrenamientos', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  test('devuelve un plan vacío cuando no hay registros', () => {
    expect(obtenerPlan()).toEqual([])
  })

  test('agrega un entrenamiento al plan como pendiente', () => {
    const plan = agregarEntrenamiento(1)

    expect(plan).toEqual([
      { id: 1, completado: false },
    ])

    expect(obtenerPlan()).toEqual(plan)
  })

  test('evita agregar el mismo entrenamiento dos veces', () => {
    agregarEntrenamiento(1)
    const plan = agregarEntrenamiento(1)

    expect(plan).toHaveLength(1)
  })

  test('permite registrar distintos entrenamientos', () => {
    agregarEntrenamiento(1)
    agregarEntrenamiento(2)

    expect(obtenerPlan()).toHaveLength(2)
  })

  test('marca un entrenamiento como completado', () => {
    agregarEntrenamiento(1)
    cambiarEstadoEntrenamiento(1)

    expect(obtenerPlan()[0].completado).toBe(true)
  })

  test('permite volver un entrenamiento a pendiente', () => {
    agregarEntrenamiento(1)
    cambiarEstadoEntrenamiento(1)
    cambiarEstadoEntrenamiento(1)

    expect(obtenerPlan()[0].completado).toBe(false)
  })

  test('elimina un entrenamiento del plan', () => {
    agregarEntrenamiento(1)
    agregarEntrenamiento(2)

    const plan = quitarEntrenamiento(1)

    expect(plan).toEqual([
      { id: 2, completado: false },
    ])
  })

  test('calcula correctamente el resumen de progreso', () => {
    agregarEntrenamiento(1)
    agregarEntrenamiento(2)
    cambiarEstadoEntrenamiento(1)

    expect(obtenerResumen()).toEqual({
      total: 2,
      completados: 1,
      pendientes: 1,
    })
  })

  test('calcula el resumen de un plan vacío', () => {
    expect(obtenerResumen()).toEqual({
      total: 0,
      completados: 0,
      pendientes: 0,
    })
  })

  test('maneja datos JSON incorrectos sin fallar', () => {
    localStorage.setItem(
      'fitness-tracker-plan',
      '{datos incorrectos'
    )

    expect(obtenerPlan()).toEqual([])
  })

  test('rechaza datos guardados que no sean un arreglo', () => {
    localStorage.setItem(
      'fitness-tracker-plan',
      JSON.stringify({ id: 1 })
    )

    expect(obtenerPlan()).toEqual([])
  })
})
