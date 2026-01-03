describe('Home', () => {
  it('muestra el texto Buscar hoteles', () => {
    cy.visit('/')
    cy.contains('Buscar hoteles').should('exist')
  })
})
