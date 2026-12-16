import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

Given('que acesso a página inicial do Cypress', () => {
  cy.visit('https://example.cypress.io/');
});

// Cenário 1 
When('clico na opção {string}', (opcao) => {
  cy.get('.home-list').contains('a', opcao).click({ force: true });
});

When('digito o e-mail {string}', (email) => {
  cy.get('.action-email').type(email);
});

Then('o campo de e-mail deve conter o valor {string}', (email) => {
  cy.get('.action-email').should('have.value', email);
});

// Cenário 2 
When('clico no botao com id {string}', (idBotao) => {
  cy.get(`#${idBotao}`).click();
});

Then('o botão deve exibir o texto {string}', (textoEsperado) => {
  cy.get('#query-btn').should('contain', textoEsperado);
});