import { describe, expect, test } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'

import Inicio from './Inicio'

describe('Página Inicio', () => {
  test('muestra la presentación de Fitness Tracker', () => {
    render(
      <MemoryRouter>
        <Inicio />
      </MemoryRouter>
    )

    expect(
      screen.getByText(/construye tu mejor/i)
    ).toBeInTheDocument()

    expect(
      screen.getByText(/tu progreso importa/i)
    ).toBeInTheDocument()
  })

  test('permite acceder al listado de entrenamientos', () => {
    render(
      <MemoryRouter>
        <Inicio />
      </MemoryRouter>
    )

    const enlace = screen.getByRole('link', {
      name: /explorar entrenamientos/i,
    })

    expect(enlace).toHaveAttribute(
      'href',
      '/entrenamientos'
    )
  })

  test('muestra el panel de progreso inicial', () => {
    render(
      <MemoryRouter>
        <Inicio />
      </MemoryRouter>
    )

    expect(
      screen.getByText(/entrenamientos completados/i)
    ).toBeInTheDocument()

    expect(screen.getByText('0')).toBeInTheDocument()
  })
})
