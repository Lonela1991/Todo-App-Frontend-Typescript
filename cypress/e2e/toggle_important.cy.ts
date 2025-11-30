describe('Toggle Important', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/');
    cy.clearLocalStorage();

    // Setup: create a task
    cy.get('[data-cy="task-input"]').type('Important toggle Test');
    cy.get('[data-cy="add-task-btn"]').click();
  });

  it('toggles the important status', () => {
    // 1. Before clicking — star should NOT have warning color
    cy.get('[data-cy="toggle-important"] svg').should('have.class', 'MuiSvgIcon-colorDisabled');

    // 2. Click to mark as important
    cy.get('[data-cy="toggle-important"]').click();

    // 3. The star should now have warning color
    cy.get('[data-cy="toggle-important"] svg').should('have.class', 'MuiSvgIcon-colorWarning');

    // 4. Click again to unmark
    cy.get('[data-cy="toggle-important"]').click();

    cy.get('[data-cy="toggle-important"] svg').should('have.class', 'MuiSvgIcon-colorDisabled');
  });
});
