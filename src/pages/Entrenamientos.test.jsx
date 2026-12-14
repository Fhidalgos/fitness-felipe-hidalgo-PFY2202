import { beforeEach, describe, expect, jest, test } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'

import Entrenamientos from './Entrenamientos'
import { obtenerEntrenamientos } from '../services/entrenamientosService'

jest.mock('../services/entrenamientosService', () => ({
  obtenerEntrenamientos: jest.fn(),
}))

const datos = [
  {
    id: 1,
    titulo: 'Entrenamiento de fuerza',
    categoria: 'Fuerza',
    duracion: 45,
    nivel: 'Intermedio',
    descripcion: 'Rutina de fuerza.',
  },
  {
    id: 2,
    titulo: 'Cardio intensivo',
    categoria: 'Cardio',
    duracion: 30,
    nivel: 'Avanzado',
    descripcion: 'Rutina de cardio.',
  },
]

function mostrarPagina() {
  return render(
    <MemoryRouter>
      <Entrenamientos />
    </MemoryRouter>
  )
}

describe('Página Entrenamientos', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('muestra el estado de carga', () => {
    obtenerEntrenamientos.mockImplementation(
      () => new Promise(() => {})
    )

    mostrarPagina()

    expect(
      screen.getByText(/cargando entrenamientos/i)
    ).toBeInTheDocument()
  })

  test('muestra los entrenamientos obtenidos', async () => {
    obtenerEntrenamientos.mockResolvedValue(datos)

    mostrarPagina()

    expect(
      await screen.findByText('Entrenamiento de fuerza')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Cardio intensivo')
    ).toBeInTheDocument()
  })

  test('informa cuando no hay entrenamientos', async () => {
    obtenerEntrenamientos.mockResolvedValue([])

    mostrarPagina()

    expect(
      await screen.findByText(/no hay entrenamientos disponibles/i)
    ).toBeInTheDocument()
  })

  test('muestra errores y permite reintentar', async () => {
    obtenerEntrenamientos
      .mockRejectedValueOnce(new Error('Error de prueba'))
      .mockResolvedValueOnce(datos)

    const usuario = userEvent.setup()

    mostrarPagina()

    expect(
      await screen.findByRole('alert')
    ).toHaveTextContent('Error de prueba')

    await usuario.click(
      screen.getByRole('button', { name: /reintentar/i })
    )

    expect(
      await screen.findByText('Entrenamiento de fuerza')
    ).toBeInTheDocument()
  })
})
