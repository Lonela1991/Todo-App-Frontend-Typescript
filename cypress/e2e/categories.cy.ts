describe('Categories', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/');
  });

  it('should render all categories in the select dropdown', () => {
    // 1. Open the category select dropdown
    cy.get('[data-cy="category-select"]').click();

    const categories = [
      { id: 1, name: 'Arbete' },
      { id: 2, name: 'Privat' },
      { id: 3, name: 'Skola' },
      { id: 4, name: 'Shopping' },
      { id: 5, name: 'Viktigt' },
    ];

    categories.forEach((cat) => {
      // 2 .Verify that each category option exists and displays the correct name
      cy.get(`[data-cy="category-${cat.id}"]`).should('contain', cat.name);
    });
  });

  it('should display the correct chip when adding a task with a category', () => {
    // 1. Type a new task into the input field
    cy.get('[data-cy="task-input"]').find('input').type('Göra klart labb 2');

    // 2. Open the category dropdown
    cy.get('[data-cy="category-select"]').click();

    // 3. Select the "Skola" category (id 3)
    cy.get('[data-cy="category-3"]').click();

    // 4. Click the add button to create the task
    cy.get('[data-cy="add-task-btn"]').click();

    // 5. Verify that the first task in the list contains the text of the new task
    cy.get('[data-cy="task-item"]').first().should('contain', 'Göra klart labb 2');

    // 6. Verify that the category chip for this task shows "Skola"
    cy.get('[data-cy="task-item"]')
      .first()
      .find('[data-cy="category-chip"]')
      .should('contain', 'Skola');
  });
});
