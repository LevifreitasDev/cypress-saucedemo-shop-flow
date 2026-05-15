🚀 Automação de Testes E2E - SauceDemo com Cypress
📌 Sobre o Projeto

Projeto de automação de testes End-to-End (E2E) desenvolvido para validar o fluxo completo de compra da plataforma SauceDemo utilizando Cypress.

O objetivo deste projeto é aplicar boas práticas de automação, garantindo maior confiabilidade, organização e escalabilidade dos testes.

🛠 Tecnologias Utilizadas
Cypress
JavaScript
Node.js
Fixtures
Custom Commands
Git & GitHub
📂 Estrutura do Projeto
cypress-saucedemo-shop-flow/
│
├── cypress/
│   ├── e2e/
│   │   └── spec.cy.js
│   │
│   ├── fixtures/
│   │
│   └── support/
│
├── docs/
│   ├── casos-de-teste.md
│   └── plano-de-teste.md
│
├── node_modules/
├── cypress.config.js
├── package.json
└── README.md
🎯 Funcionalidades Automatizadas

✅ Login na aplicação
✅ Validação de produtos
✅ Adição de itens ao carrinho
✅ Fluxo de checkout
✅ Finalização de compra
✅ Validações de interface
✅ Massa de dados utilizando fixtures

⚙️ Diferenciais do Projeto
🔹 Data-Driven Testing

Utilização de arquivos fixtures para gerenciamento de massa de dados.

🔹 Reutilização de Código

Implementação de Custom Commands para abstrair ações repetitivas.

🔹 Organização Escalável

Separação de testes, documentação e suporte seguindo boas práticas.

🔹 Resiliência

Tratamento de elementos assíncronos do navegador.

▶️ Como Executar o Projeto
1️⃣ Clonar o repositório
git clone https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
2️⃣ Acessar a pasta do projeto
cd cypress-saucedemo-shop-flow
3️⃣ Instalar as dependências
npm install
4️⃣ Executar o Cypress
Modo Interface
npx cypress open
Modo Headless
npx cypress run
🧪 Cenários Automatizados
Cenário	Status
Login com sucesso	✅
Adicionar produto ao carrinho	✅
Finalizar compra	✅
Validar produtos na tela	✅
Fluxo completo de checkout	✅
📋 Documentação

O projeto possui documentação complementar na pasta docs/.

plano-de-teste.md
casos-de-teste.md
🌐 Aplicação Testada

SauceDemo

👨‍💻 Autor

Desenvolvido por Wedson Levi ou theexpertdev

GitHub
📄 Licença

Este projeto foi desenvolvido para fins educacionais e de aprendizado em automação de testes.