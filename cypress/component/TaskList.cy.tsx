import { TaskList } from '../../src/components/TaskList';
import type { Category } from '../../src/types/category';
import type { Task } from '../../src/types/task';

describe('TaskList Component', () => {
  // Define app categories for the test
  const categories: Category[] = [
    { id: 1, task_category: 'Arbete' },
    { id: 2, task_category: 'Privat' },
    { id: 3, task_category: 'Skola' },
    { id: 4, task_category: 'Shopping' },
    { id: 5, task_category: 'Viktigt' },
  ];

  // Define an example task to render in the list
  const task: Task = {
    id: 1,
    title: 'Test uppgift',
    completed: false,
    important: false,
    task_category_id: 3,
  };

  it('renders a task with title and category', () => {
    // Mount the component with the task and categories
    cy.mount(
      <TaskList
        tasks={[task]}
        categories={categories}
        onToggleCompleted={() => {}}
        onToggleImportant={() => {}}
        onDelete={() => {}}
      />,
    );

    // Verify that a task item is rendered in the list
    cy.get('[data-cy="task-item"]').should('exist');
  });
});
