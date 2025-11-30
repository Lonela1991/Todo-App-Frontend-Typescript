import { CategoryChip } from '../../src/components/CategoryChip';
import type { Category } from '../../src/types/category';

describe('CategoryChip Component', () => {
  // Define an array of categories to test all possible cases
  const categories: Category[] = [
    { id: 1, task_category: 'Arbete' },
    { id: 2, task_category: 'Privat' },
    { id: 3, task_category: 'Skola' },
    { id: 4, task_category: 'Shopping' },
    { id: 5, task_category: 'Viktigt' },
  ];

  // Iterate over each category and run the same test
  categories.forEach((category) => {
    it(`renders correct label and data-cy for ${category.task_category}`, () => {
      // Mount the CategoryChip component with the given category
      cy.mount(<CategoryChip category={category} />);

      // Wait a moment so the chip is visible
      cy.wait(2000); // 2 seconds

      // Verify that the chip displays the correct category label
      cy.get('[data-cy="category-chip"]').should('contain.text', category.task_category);

      // Verify that the data-cy attribute exists for testing purposes
      cy.get(`[data-cy="category-chip"]`).should('exist');
    });
  });

  it('renders nothing when category is null', () => {
    // Mount the CategoryChip with null category
    cy.mount(<CategoryChip category={null} />);

    // Verify that the component does not render anything
    cy.get('[data-cy="category-chip"]').should('not.exist');
  });
});
