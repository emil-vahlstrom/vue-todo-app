describe('Todo application', () => {
  it('loads the application', () => {
    cy.visit('/')
    cy.get('h1').should('be.visible')
  })
})