// Ignorar erros do site(para teste)
Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})

describe('teste carrinho e-commerce', () => {
  it('deve realizar login e uma compra com sucesso', () => {

    cy.fixture('user').then((user) => {
      // 1.Login
      cy.login(user.username, user.password)

      // 2.Verificar sen entrou no sistema
      cy.url().should('include', '/inventory')
      cy.get('.title').should('have.text', 'Products')

      // 3.Adicionar produtos ao carrinho
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
      cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

      // 4.Abrir carrinho e realizar checkout
      cy.get('[data-test="shopping-cart-link"]').click()
      cy.get('[data-test="checkout"]').click()

      // 5.Precher fomulário com os dados do cliente
      cy.dados_user(user.firstName, user.lastName, user.postalCode)

      // 6.Finalizar compra
      cy.get('[data-test="finish"]').click()

      // 7.Verificar se finalizou a compra com sucesso
      cy.get('.title').should('have.text', 'Checkout: Complete!')
      cy.get('.complete-header').should('have.text', 'Thank you for your order!')
    })
  }
  )
})

