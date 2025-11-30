describe('TodoApp - Add Task', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/');
    cy.clearLocalStorage();
    // Setup: clear the task input before each test
    cy.get('[data-cy="task-input"]').find('input').clear();
  });

  it('should add a new task with selected category', () => {
    // 1. Write Task "Köp kaffe"
    cy.get('[data-cy="task-input"]').find('input').type('Köp kaffe');

    // 2. Choose Category "Shopping"
    cy.get('[data-cy="category-select"]').click();
    cy.get('[data-cy="category-4"]').click();

    // 3. Add Task with Category
    cy.get('[data-cy="add-task-btn"]').click();

    // 4. Check Task title
    cy.get('[data-cy="task-item"]').first().should('contain.text', 'Köp kaffe');

    // 5. Check Category
    cy.get('[data-cy="category-chip"]').first().should('contain.text', 'Shopping');
  });

  it('should add a new task without selecting a category', () => {
    // 1. Type Task "Read book"
    cy.get('[data-cy="task-input"]').find('input').type('Läsa bok');

    // 2. Add Task without Category
    cy.get('[data-cy="add-task-btn"]').click();

    // 3. Check Task title
    cy.get('[data-cy="task-item"]').first().should('contain.text', 'Läsa bok');

    // 4. Check that no category chip exists for this task
    cy.get('[data-cy="task-item"]').first().find('[data-cy="category-chip"]').should('not.exist');
  });
});
