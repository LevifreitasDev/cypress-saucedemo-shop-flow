# Detalhamento dos Casos de Teste

## CT-01: Fluxo de Compra Completo (Happy Path)

**Objetivo:** Validar que um usuário autenticado consegue finalizar uma compra com múltiplos itens.

**Pré-condições:**
- Possuir um usuário válido cadastrado no sistema.
- Estar na página inicial [saucedemo.com](https://www.saucedemo.com/).

**Passos:**
1. Realizar login com credenciais válidas.
2. Validar o redirecionamento para a página de inventário.
3. Adicionar "Sauce Labs Backpack" ao carrinho.
4. Adicionar "Sauce Labs Bike Light" ao carrinho.
5. Acessar o carrinho de compras.
6. Iniciar o processo de Checkout.
7. Preencher Primeiro Nome, Sobrenome e Código Postal.
8. Confirmar a visão geral do pedido.
9. Finalizar a compra.

**Resultado Esperado:**
- O sistema deve exibir a mensagem "Thank you for your order!" e o título "Checkout: Complete!".