import { describe, expect, test } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'

import TarjetaEntrenamiento from './TarjetaEntrenamiento'

const entrenamiento = {
  id: 3,
  titulo: 'Rutina de cuerpo completo',
  categoria: 'Fuerza',
  duracion: 60,
  nivel: 'Intermedio',
  descripcion: 'Trabaja los principales grupos musculares.',
}

describe('TarjetaEntrenamiento', () => {
  test('muestra los datos del entrenamiento', () => {
    render(
      <MemoryRouter>
        <TarjetaEntrenamiento entrenamiento={entrenamiento} />
      </MemoryRouter>
    )

    expect(
      screen.getByText('Rutina de cuerpo completo')
    ).toBeInTheDocument()

    expect(screen.getByText('Fuerza')).toBeInTheDocument()
    expect(screen.getByText('60 min')).toBeInTheDocument()
    expect(screen.getByText('Intermedio')).toBeInTheDocument()
  })

  test('muestra la descripción del entrenamiento', () => {
    render(
      <MemoryRouter>
        <TarjetaEntrenamiento entrenamiento={entrenamiento} />
      </MemoryRouter>
    )

    expect(
      screen.getByText(/trabaja los principales grupos musculares/i)
    ).toBeInTheDocument()
  })

  test('genera el enlace correcto al detalle', () => {
    render(
      <MemoryRouter>
        <TarjetaEntrenamiento entrenamiento={entrenamiento} />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('link', { name: /ver detalles/i })
    ).toHaveAttribute('href', '/entrenamientos/3')
  })
})
