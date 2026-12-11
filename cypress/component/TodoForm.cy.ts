import TodoForm from '@/components/TodoForm.vue'

describe('Component test', () => {
  it('render a form', () => {
    cy.mount(TodoForm)
    cy.get('input').should('be.visible')
    //cy.get('input').should('not.include.value')
    cy.get('button').should('be.visible')
  })
})