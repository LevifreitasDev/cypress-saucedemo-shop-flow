# Plano de Teste - SauceDemo E-commerce

1. Introdução
Este documento descreve a estratégia de teste para validar o fluxo principal de compra do e-commerce SauceDemo. O objetivo é garantir que as funcionalidades críticas (Login e Checkout) estejam operacionais.

2. Escopo
- **Funcionalidades Testadas:** Autenticação de usuário, adição de itens ao carrinho, preenchimento de informações de envio e conclusão de pedido.
- **Ambiente:** Desktop / Web.

3. Estratégia de Automação
- **Ferramenta:** Cypress.
- **Padrões Adotados:** - **Custom Commands:** Para encapsular comportamentos repetitivos (Login e Preenchimento de Dados).
  - **Fixtures:** Para isolar a massa de dados (usuário, senha, endereço) da lógica do teste.
  - **Error Handling:** Implementação de tratamento para `uncaught:exception` para evitar falhas por scripts de terceiros.

4. Ferramentas e Tecnologias
- Framework: Cypress
- Linguagem: JavaScript
- Relatórios: Cypress Cloud / Screenshots & Videos (Nativos)