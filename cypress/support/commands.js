// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('login', (username, password) => {
  cy.visit('https://www.saucedemo.com/')
  cy.get('[data-test="username"]').type(username)
  cy.get('[data-test="password"]').type(password, { force: true })
  cy.get('[data-test="login-button"]').click()
})

Cypress.Commands.add('dados_user', (firstName, lastName, postalCode) => {
  cy.get('[data-test="firstName"]').type('Levi')
  cy.get('[data-test="lastName"]').type('Freitas')
  cy.get('[data-test="postalCode"]').type('62790000')
  cy.get('[data-test="continue"]').click()
})