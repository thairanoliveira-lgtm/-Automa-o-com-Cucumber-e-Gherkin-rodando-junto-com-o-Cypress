import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given('que acesso a página inicial do Cypress', () => {
  cy.visit('https://example.cypress.io/');
});

// Cenário 1: Preencher e-mail
When('clico na opção {string}', (opcao) => {
  cy.get('.home-list').contains('a', opcao).click({ force: true });
});

When('digito o e-mail {string}', (email) => {
  cy.get('.action-email').type(email);
});

Then('o campo de e-mail deve conter o valor {string}', (email) => {
  cy.get('.action-email').should('have.value', email);
});

// Cenário 2: Clicar no botão
When('clico no botao com id {string}', (idBotao) => {
  cy.get(`#${idBotao}`).click();
});

Then('o botão deve exibir o texto {string}', (textoEsperado) => {
  cy.get('#query-btn').should('contain', textoEsperado);
});

// Cenário 3: Marcar e desmarcar checkbox com pausa visual
When('marco e desmarco o checkbox com valor {string}', (valor) => {
  const seletor = `.action-checkboxes [value="${valor}"]`;

  // 1ª vez: marca (fica azul) e desmarca
  cy.get(seletor).check().should('be.checked');
  cy.wait(1000);
  cy.get(seletor).uncheck().should('not.be.checked');
  cy.wait(1000);

  // 2ª vez: marca (fica azul) e desmarca
  cy.get(seletor).check().should('be.checked');
  cy.wait(1000);
  cy.get(seletor).uncheck().should('not.be.checked');
  cy.wait(1000);

  // Marca uma última vez para finalizar azul
  cy.get(seletor).check().should('be.checked');
  cy.wait(1000);
});

Then('o checkbox com valor {string} deve ficar marcado em azul', (valor) => {
  cy.get(`.action-checkboxes [value="${valor}"]`)
    .should('be.checked')
    .and('match', ':checked');
});

// Cenário 4: Sequência exata  
When('seleciono as frutas {string}, {string} e {string}', (fruta1, fruta2, fruta3) => {
  // 1. Garante/clica na opção inicial Select a fruit
  cy.get('.action-select').select('--Select a fruit--').should('have.value', '--Select a fruit--');
  cy.wait(1000);

  // 2. Depois clica em "apples"
  cy.get('.action-select').select(fruta1).should('have.value', 'fr-apples');
  cy.wait(1000);

  // 3. Depois clica em "oranges"
  cy.get('.action-select').select(fruta2).should('have.value', 'fr-oranges');
  cy.wait(1000);

  // 4. Depois clica em "bananas"
  cy.get('.action-select').select(fruta3).should('have.value', 'fr-bananas');
  cy.wait(1000);
});

Then('devo selecionar e parar na opção {string}', (opcaoPadrao) => {
  // 5. Volta e para em "--Select a fruit--" de novo
  cy.get('.action-select')
    .select(opcaoPadrao)
    .should('have.value', '--Select a fruit--');
});