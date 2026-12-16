# language: pt
Funcionalidade: Preenchimento de Formulário e Interação com Ações
  Como um estudante de QA
  Quero interagir com os elementos na página de exemplos
  Para validar o funcionamento básico do Cypress com Cucumber

  Cenário: Preencher e-mail válido com sucesso
    Dado que acesso a página inicial do Cypress
    Quando clico na opção "type"
    E digito o e-mail "aluno@senaibahia.com.br"
    Então o campo de e-mail deve conter o valor "aluno@senaibahia.com.br"

  Cenário: Clicar no botao com sucesso
    Dado que acesso a página inicial do Cypress
    Quando clico na opção "Querying"
    E clico no botao com id "query-btn"
    Então o botão deve exibir o texto "Button"

  Cenário: Marcar e desmarcar checkbox e finalizar marcado
    Dado que acesso a página inicial do Cypress
    Quando clico na opção "check"
    E marco e desmarco o checkbox com valor "checkbox1"
    Então o checkbox com valor "checkbox1" deve ficar marcado em azul

  Cenário: Selecionar as três frutas e voltar para a opção padrão
    Dado que acesso a página inicial do Cypress
    Quando clico na opção "select"
    E seleciono as frutas "apples", "oranges" e "bananas"
    Então devo selecionar e parar na opção "--Select a fruit--"