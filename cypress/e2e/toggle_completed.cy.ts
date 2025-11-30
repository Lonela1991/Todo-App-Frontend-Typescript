describe('Toggle completed', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/');
    cy.clearLocalStorage();

    // Setup: create a task
    cy.get('[data-cy="task-input"]').find('input').type('Completed toggle test');
    cy.get('[data-cy="add-task-btn"]').click();
  });

  it('toggles the completed status', () => {
    // 1. Before clicking — the title should NOT have line-through
    cy.get('[data-cy="task-title"]')
      .should('have.css', 'text-decoration')
      .and('not.include', 'line-through');

    // 2. Click the toggle button
    cy.get('[data-cy="toggle-completed"]').click();

    // 3. After clicking the title should have line-through
    cy.get('[data-cy="task-title"]')
      .should('have.css', 'text-decoration')
      .and('include', 'line-through');

    // 4. After clicking again the line-through should be removed
    cy.get('[data-cy="toggle-completed"]').click();

    cy.get('[data-cy="task-title"]')
      .should('have.css', 'text-decoration')
      .and('not.include', 'line-through');
  });
});
