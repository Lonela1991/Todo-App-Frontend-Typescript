import TodoApp from '../../src/pages/TodoApp';

describe('TodoApp Component', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders the TodoApp component', () => {
    cy.mount(<TodoApp />);
    // Check that the app container exists
    cy.get('[data-cy="todo-app"]').should('exist');

    // Check that input and button exist
    cy.get('[data-cy="task-input"]').should('exist');
    cy.get('[data-cy="add-task-btn"]').should('exist');

    // Check that empty state is shown initially
    cy.get('[data-cy="empty-state"]').should('contain.text', 'Inga uppgifter än');
  });
});
