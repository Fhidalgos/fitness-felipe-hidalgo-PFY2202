/* global cy */

describe('Fitness Tracker - Pruebas E2E', () => {
  beforeEach(() => {
    cy.visit('/', {
      onBeforeLoad(ventana) {
        ventana.localStorage.clear()
      },
    })
  })

  it('1. Permite navegar del inicio al catálogo', () => {
    cy.contains('Explorar entrenamientos').click()

    cy.location('hash').should(
      'eq',
      '#/entrenamientos'
    )

    cy.contains('Entrenamiento de fuerza')
      .should('be.visible')

    cy.contains('Cardio intensivo')
      .should('be.visible')
  })

  it('2. Consulta los detalles de una rutina', () => {
    cy.contains('Explorar entrenamientos').click()

    cy.contains('Ver detalles').first().click()

    cy.location('hash').should(
      'eq',
      '#/entrenamientos/1'
    )

    cy.contains('300 kcal').should('be.visible')
    cy.contains('Sentadillas').should('be.visible')
    cy.contains('Press de banca').should('be.visible')
    cy.contains('Peso muerto').should('be.visible')
  })

  it('3. Registra una rutina y conserva su progreso', () => {
    cy.visit('/#/entrenamientos/1')

    cy.contains('Agregar a mi plan').click()

    cy.contains('Estado: Pendiente')
      .should('be.visible')

    cy.contains('Marcar como completado').click()

    cy.contains('Estado: Completado')
      .should('be.visible')

    cy.reload()

    cy.contains('Estado: Completado')
      .should('be.visible')
  })

  it('4. Permite cambiar el estado y eliminar una rutina', () => {
    cy.visit('/#/entrenamientos/2')

    cy.contains('Agregar a mi plan').click()
    cy.contains('Marcar como completado').click()

    cy.contains('Estado: Completado')
      .should('be.visible')

    cy.contains('Marcar como pendiente').click()

    cy.contains('Estado: Pendiente')
      .should('be.visible')

    cy.contains('Quitar de mi plan').click()

    cy.contains('Agregar a mi plan')
      .should('be.visible')
  })
})
