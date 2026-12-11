describe('Todo application', () => {
  beforeEach(() => {
    cy.intercept('GET', 'https://dummyjson.com/todos?limit=5', {
      fixture: 'todos.json',
    }).as('getTodos')

    cy.visit('/')
    cy.wait('@getTodos')
  })

  it('displays the fetched todos', () => {
    cy.contains('h1', 'Todo App').should('be.visible')

    cy.get('[data-cy="todo-item"]')
      .should('have.length', 2)

    cy.contains('Learn Vue').should('be.visible')
    cy.contains('Learn Cypress').should('be.visible')
  })

  it('adds a new todo', () => {
    cy.intercept('POST', 'https://dummyjson.com/todos/add', {
      statusCode: 201,
      body: {
        id: 3,
        todo: 'Write Cypress tests',
        completed: false,
        userId: 1,
      },
    }).as('addTodo')

    cy.get('[data-cy="todo-input"]')
      .type('Write Cypress tests')

    cy.get('[data-cy="add-todo"]').click()

    cy.wait('@addTodo')
      .its('request.body')
      .should('deep.equal', {
        todo: 'Write Cypress tests',
        completed: false,
        userId: 1,
      })

    cy.get('[data-cy="todo-item"]')
      .should('have.length', 3)
      .first()
      .should('contain.text', 'Write Cypress tests')

    cy.get('[data-cy="todo-input"]')
      .should('have.value', '')
  })

  it('does not allow empty todos', () => {
    cy.intercept('POST', 'https://dummyjson.com/todos/add')
      .as('addTodo')

    cy.get('[data-cy="add-todo"]').click()

    cy.get('[data-cy="todo-item"]')
      .should('have.length', 2)

    cy.get('@addTodo.all').should('have.length', 0)
  })

  it('does not allow whitespace-only todos', () => {
    cy.intercept('POST', 'https://dummyjson.com/todos/add')
      .as('addTodo')

    cy.get('[data-cy="todo-input"]').type('   ')
    cy.get('[data-cy="add-todo"]').click()

    cy.get('[data-cy="todo-item"]')
      .should('have.length', 2)

    cy.get('@addTodo.all').should('have.length', 0)
  })
})