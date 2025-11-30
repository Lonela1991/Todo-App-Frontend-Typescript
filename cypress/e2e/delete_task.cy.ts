describe('Delete Task', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/');
    cy.clearLocalStorage();

    // Setup: create a task
    cy.get('[data-cy="task-input"]').type('Task to delete');
    cy.get('[data-cy="add-task-btn"]').click();
  });

  it('should delete a task', () => {
    // 1. Delete the existing task
    cy.get('[data-cy="delete-task"]').click();

    // 2. List should be empty (logic check)
    cy.get('[data-cy="task-item"]').should('have.length', 0);

    // 3. UI should show empty state (UI check)
    cy.get('[data-cy="empty-state"]').should('exist');
  });
});
