// Importa a função defineConfig do Cypress para fornecer autocompletar e tipagem na configuração
const { defineConfig } = require("cypress");

// Importa o empacotador (bundler) esbuild, responsável por compilar os testes de forma rápida
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");

// Importa o plugin principal do Cucumber para permitir a escrita de testes em BDD (Gherkin)
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");

// Importa o plugin específico que integra o pré-processador do Cucumber com o esbuild
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");

module.exports = defineConfig({
  // Configurações específicas para testes End-to-End (E2E)
  e2e: {

    // Define o padrão de busca dos arquivos de teste; aqui aponta para arquivos .feature (Gherkin)
    specPattern: "cypress/e2e/**/*.feature",

    // Função assíncrona usada para registrar plugins e interceptar eventos do Node no Cypress
    async setupNodeEvents(on, config) {

      // Inicializa e registra o plugin do Cucumber na instância do Cypress
      await addCucumberPreprocessorPlugin(on, config);

      // Intercepta o evento de pré-processamento de arquivos antes da execução dos testes
      on(
        "file:preprocessor",
        // Configura o esbuild usando o plugin do Cucumber para traduzir arquivos .feature em JS executável
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );
      // Vai retornar o objeto de configuração atualizado para que o Cypress aplique as alterações
      return config;
    },
  },
});