/// <reference types="cypress" />


it('login test', function() {
    cy.visit('https://renweb-v3-redesign.renmoney.com/')
    cy.get('.nav__actions > :nth-child(1)').click()
    cy.get('#email').type('akpanudootobong@gmail.com')
    cy.get('.btn').click()
    cy.wait(3000)
    cy.get('#password').type('Abc1234@')
    cy.get('.btn').click()
})