import { beforeEach, describe, expect, test } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import ControlesPlan from './ControlesPlan'
import { agregarEntrenamiento } from '../services/planService'

describe('Componente ControlesPlan', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  test('muestra el botón para agregar un entrenamiento', () => {
    render(<ControlesPlan entrenamientoId={1} />)

    expect(
      screen.getByRole('button', { name: /agregar a mi plan/i })
    ).toBeInTheDocument()
  })

  test('agrega un entrenamiento y muestra su estado pendiente', async () => {
    const usuario = userEvent.setup()
    render(<ControlesPlan entrenamientoId={1} />)

    await usuario.click(
      screen.getByRole('button', { name: /agregar a mi plan/i })
    )

    expect(
      screen.getByText(/estado: pendiente/i)
    ).toBeInTheDocument()

    expect(
      screen.getByText(/entrenamiento agregado a tu plan/i)
    ).toBeInTheDocument()
  })

  test('permite completar un entrenamiento y volverlo a pendiente', async () => {
    const usuario = userEvent.setup()
    render(<ControlesPlan entrenamientoId={2} />)

    await usuario.click(
      screen.getByRole('button', { name: /agregar a mi plan/i })
    )

    await usuario.click(
      screen.getByRole('button', { name: /marcar como completado/i })
    )

    expect(
      screen.getByText(/estado: completado/i)
    ).toBeInTheDocument()

    await usuario.click(
      screen.getByRole('button', { name: /marcar como pendiente/i })
    )

    expect(
      screen.getByText(/estado: pendiente/i)
    ).toBeInTheDocument()
  })

  test('permite quitar un entrenamiento del plan', async () => {
    const usuario = userEvent.setup()
    render(<ControlesPlan entrenamientoId={3} />)

    await usuario.click(
      screen.getByRole('button', { name: /agregar a mi plan/i })
    )

    await usuario.click(
      screen.getByRole('button', { name: /quitar de mi plan/i })
    )

    expect(
      screen.getByRole('button', { name: /agregar a mi plan/i })
    ).toBeInTheDocument()

    expect(
      screen.getByText(/entrenamiento eliminado de tu plan/i)
    ).toBeInTheDocument()
  })

  test('recupera un entrenamiento guardado previamente', () => {
    agregarEntrenamiento(4)

    render(<ControlesPlan entrenamientoId={4} />)

    expect(
      screen.getByText(/estado: pendiente/i)
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', { name: /marcar como completado/i })
    ).toBeInTheDocument()
  })
})
