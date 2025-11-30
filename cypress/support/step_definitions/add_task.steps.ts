import { Given, When, Then, Before } from '@badeball/cypress-cucumber-preprocessor';

Before(() => {
  cy.visit('http://localhost:5173/');
});

Given('Jag är på TodoApp-sidan', () => {});

When('Jag skriver {string} i inputfältet', (text: string) => {
  cy.get('[data-cy="task-input"]', { timeout: 10000 }).find('input').clear().type(text);
});

When('jag väljer kategori {string}', (category: string) => {
  cy.get('[data-cy="category-select"]').click();
  cy.contains(category).click();
});

When('jag klickar på Lägg till', () => {
  cy.get('[data-cy="add-task-btn"]').click();
});

Then('ska uppgiften visas i listan med text {string}', (text: string) => {
  cy.get('[data-cy="task-list"] [data-cy="task-item"]', { timeout: 10000 })
    .contains(text)
    .should('be.visible');
});

Then('uppgiften har kategori-chip {string}', (category: string) => {
  cy.get('[data-cy="task-list"] [data-cy="category-chip"]', { timeout: 10000 })
    .should('contain.text', category)
    .and('be.visible');
});
