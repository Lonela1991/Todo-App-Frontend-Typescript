Feature: Add task

Scenario: Add a new task with category
    Given Jag är på TodoApp-sidan
    When Jag skriver "Köp kaffe" i inputfältet
    And jag väljer kategori "Shopping"
    And jag klickar på Lägg till
    Then ska uppgiften visas i listan med text "Köp kaffe"
    And uppgiften har kategori-chip "Shopping"