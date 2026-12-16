# 🧪 Automação de Testes E2E com Cypress e Cucumber (BDD)

Este repositório contém um projeto de automação de testes End-to-End (E2E) desenvolvido durante as aulas de Qualidade de Software (QA) no **SENAI Bahia**. O objetivo é validar interações fundamentais de interface na aplicação de demonstração do Cypress (*Kitchen Sink* - `https://example.cypress.io`), utilizando a metodologia **BDD (Behavior-Driven Development)** com Gherkin em português.

---

## 🛠️ Tecnologias Utilizadas

* **[Node.js](https://nodejs.org/):** Ambiente de execução JavaScript.
* **[Cypress](https://www.cypress.io/):** Framework principal para automação de testes E2E no navegador.
* **[Cucumber Preprocessor (`@badeball/cypress-cucumber-preprocessor`)](https://github.com/badeball/cypress-cucumber-preprocessor):** Integração para escrita de cenários em linguagem natural (Gherkin).
* **JavaScript (ES6+):** Linguagem utilizada na implementação dos *Step Definitions*.

---

## 📁 Estrutura do Projeto

```text
FRONT-END.TEST.SITE.SENAI/
└── test.senai01/
    ├── cypress/
    │   ├── e2e/
    │   │   ├── formulario.feature    # Especificação dos cenários em Gherkin (PT-BR)
    │   │   └── formulario.js         # Implementação dos passos (Step Definitions)
    │   ├── fixtures/                 # Massas de dados estáticas
    │   └── support/                  # Comandos customizados e configurações globais
    ├── cypress.config.js             # Configurações principais do Cypress e Cucumber
    └── package.json                  # Dependências e scripts do projeto
 
