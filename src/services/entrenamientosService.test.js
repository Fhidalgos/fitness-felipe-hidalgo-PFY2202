import {
  afterEach,
  beforeEach,
  describe,
  expect,
  jest,
  test,
} from '@jest/globals'

import { obtenerEntrenamientos } from './entrenamientosService'

// Guardamos la implementación original de fetch
const fetchOriginal = globalThis.fetch

// Datos simulados para las pruebas
const entrenamientosPrueba = [
  {
    id: 1,
    titulo: 'Entrenamiento de fuerza',
    categoria: 'Fuerza',
    duracion: 45,
  },
  {
    id: 2,
    titulo: 'Cardio intensivo',
    categoria: 'Cardio',
    duracion: 30,
  },
]

describe('Servicio REST de entrenamientos', () => {
  beforeEach(() => {
    globalThis.fetch = jest.fn()
  })

  afterEach(() => {
    globalThis.fetch = fetchOriginal
    jest.clearAllMocks()
  })

  test('obtiene correctamente el listado de entrenamientos', async () => {
    globalThis.fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue(entrenamientosPrueba),
    })

    const resultado = await obtenerEntrenamientos()

    expect(resultado).toEqual(entrenamientosPrueba)
    expect(resultado).toHaveLength(2)

    expect(globalThis.fetch).toHaveBeenCalledTimes(1)

    expect(globalThis.fetch).toHaveBeenCalledWith(
      '/api/entrenamientos',
      {
        signal: undefined,
      }
    )
  })

  test('permite enviar una señal de cancelación', async () => {
    const controlador = new AbortController()

    globalThis.fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue([]),
    })

    const resultado = await obtenerEntrenamientos({
      signal: controlador.signal,
    })

    expect(resultado).toEqual([])

    expect(globalThis.fetch).toHaveBeenCalledWith(
      '/api/entrenamientos',
      {
        signal: controlador.signal,
      }
    )
  })

  test('acepta un listado vacío como respuesta válida', async () => {
    globalThis.fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue([]),
    })

    await expect(
      obtenerEntrenamientos()
    ).resolves.toEqual([])
  })

  test('informa cuando el servidor devuelve un error HTTP', async () => {
    globalThis.fetch.mockResolvedValue({
      ok: false,
      status: 500,
    })

    await expect(
      obtenerEntrenamientos()
    ).rejects.toThrow(
      'No se pudieron cargar los entrenamientos. Código: 500'
    )
  })

  test('rechaza respuestas que no sean un arreglo', async () => {
    globalThis.fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue({
        mensaje: 'Formato incorrecto',
      }),
    })

    await expect(
      obtenerEntrenamientos()
    ).rejects.toThrow(
      'La API devolvió un formato de datos incorrecto.'
    )
  })

  test('propaga los errores de conexión', async () => {
    globalThis.fetch.mockRejectedValue(
      new Error('Sin conexión')
    )

    await expect(
      obtenerEntrenamientos()
    ).rejects.toThrow('Sin conexión')
  })
})
