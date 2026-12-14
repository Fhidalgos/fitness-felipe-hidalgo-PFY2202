import {
  beforeEach,
  describe,
  expect,
  jest,
  test,
} from '@jest/globals'

import { render, screen } from '@testing-library/react'
import { useParams } from 'react-router'
import { useQuery } from '@apollo/client/react'

import DetalleEntrenamiento from './DetalleEntrenamiento'
import { obtenerEntrenamientos } from '../services/entrenamientosService'

// Simulación de Apollo Client para las pruebas
jest.mock('@apollo/client/react', () => ({
  useQuery: jest.fn(),
}))

// Simulación del servicio REST
jest.mock('../services/entrenamientosService', () => ({
  obtenerEntrenamientos: jest.fn(),
}))

// Simulación de la consulta GraphQL
jest.mock('../services/detalleEntrenamientoService', () => ({
  OBTENER_DETALLE_ENTRENAMIENTO: 'CONSULTA_DE_PRUEBA',
}))

const entrenamiento = {
  id: 1,
  titulo: 'Entrenamiento de fuerza',
  categoria: 'Fuerza',
  duracion: 45,
  nivel: 'Intermedio',
  descripcion: 'Fortalece tus músculos.',
}

const detalle = {
  entrenamientoId: 1,
  caloriasEstimadas: 300,
  ejercicios: [
    {
      nombre: 'Sentadillas',
      series: 3,
      repeticiones: 12,
    },
    {
      nombre: 'Press de banca',
      series: 3,
      repeticiones: 10,
    },
    {
      nombre: 'Peso muerto',
      series: 3,
      repeticiones: 10,
    },
  ],
}

describe('Página DetalleEntrenamiento', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    localStorage.clear()

    useParams.mockReturnValue({
      id: '1',
    })

    obtenerEntrenamientos.mockResolvedValue([
      entrenamiento,
    ])

    useQuery.mockReturnValue({
      loading: false,
      error: null,
      data: {
        detalleEntrenamiento: detalle,
      },
    })
  })

  test('muestra la información general del entrenamiento', async () => {
    render(<DetalleEntrenamiento />)

    expect(
      await screen.findByRole('heading', {
        name: 'Entrenamiento de fuerza',
      })
    ).toBeInTheDocument()

    expect(
      screen.getByText('Fuerza')
    ).toBeInTheDocument()

    expect(
      screen.getByText('45 minutos')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Nivel: Intermedio')
    ).toBeInTheDocument()
  })

  test('muestra las calorías y ejercicios de GraphQL', async () => {
    render(<DetalleEntrenamiento />)

    expect(
      await screen.findByText('300 kcal')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Sentadillas')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Press de banca')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Peso muerto')
    ).toBeInTheDocument()
  })

  test('consulta GraphQL con el identificador correcto', async () => {
    render(<DetalleEntrenamiento />)

    // Esperamos a que termine la carga REST
    await screen.findByText('300 kcal')

    expect(useQuery).toHaveBeenCalledWith(
      'CONSULTA_DE_PRUEBA',
      {
        variables: {
          entrenamientoId: 1,
        },
        skip: false,
      }
    )
  })

  test('permite registrar un entrenamiento en el plan', async () => {
    render(<DetalleEntrenamiento />)

    expect(
      await screen.findByRole('button', {
        name: /agregar a mi plan/i,
      })
    ).toBeInTheDocument()
  })

  test('muestra un mensaje mientras carga REST', () => {
    obtenerEntrenamientos.mockImplementation(
      () => new Promise(() => {})
    )

    render(<DetalleEntrenamiento />)

    expect(
      screen.getByText(
        /cargando detalles del entrenamiento/i
      )
    ).toBeInTheDocument()
  })

  test('muestra un mensaje mientras carga GraphQL', () => {
    // Mantenemos REST pendiente durante esta prueba
    obtenerEntrenamientos.mockImplementation(
      () => new Promise(() => {})
    )

    useQuery.mockReturnValue({
      loading: true,
      error: null,
      data: undefined,
    })

    render(<DetalleEntrenamiento />)

    expect(
      screen.getByText(
        /cargando detalles del entrenamiento/i
      )
    ).toBeInTheDocument()
  })

  test('muestra un error cuando falla REST', async () => {
    obtenerEntrenamientos.mockRejectedValue(
      new Error('Error en REST')
    )

    render(<DetalleEntrenamiento />)

    expect(
      await screen.findByText(
        'Error al cargar el entrenamiento'
      )
    ).toBeInTheDocument()

    expect(
      screen.getByRole('alert')
    ).toHaveTextContent('Error en REST')
  })

  test('muestra un error cuando falla GraphQL', () => {
    // Evitamos actualizaciones REST posteriores al test
    obtenerEntrenamientos.mockImplementation(
      () => new Promise(() => {})
    )

    useQuery.mockReturnValue({
      loading: false,
      error: new Error('Error en GraphQL'),
      data: undefined,
    })

    render(<DetalleEntrenamiento />)

    expect(
      screen.getByText(
        'Error al consultar los ejercicios'
      )
    ).toBeInTheDocument()

    expect(
      screen.getByRole('alert')
    ).toHaveTextContent('Error en GraphQL')
  })

  test('informa cuando el entrenamiento no existe', async () => {
    obtenerEntrenamientos.mockResolvedValue([])

    render(<DetalleEntrenamiento />)

    expect(
      await screen.findByText(
        /no encontramos el entrenamiento solicitado/i
      )
    ).toBeInTheDocument()
  })

  test('informa cuando GraphQL no devuelve detalles', async () => {
    useQuery.mockReturnValue({
      loading: false,
      error: null,
      data: {
        detalleEntrenamiento: null,
      },
    })

    render(<DetalleEntrenamiento />)

    expect(
      await screen.findByText(
        /no hay detalles disponibles para este entrenamiento/i
      )
    ).toBeInTheDocument()
  })

  test('rechaza identificadores inválidos', () => {
    useParams.mockReturnValue({
      id: 'abc',
    })

    render(<DetalleEntrenamiento />)

    expect(
      screen.getByText(
        /identificador de entrenamiento inválido/i
      )
    ).toBeInTheDocument()

    expect(
      obtenerEntrenamientos
    ).not.toHaveBeenCalled()

    expect(useQuery).toHaveBeenCalledWith(
      'CONSULTA_DE_PRUEBA',
      {
        variables: {
          entrenamientoId: 0,
        },
        skip: true,
      }
    )
  })
})
