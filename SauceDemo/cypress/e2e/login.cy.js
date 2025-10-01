
const users = Cypress.env('USERS')

describe('login tests', () => {

  it('valid login', () => {
    cy.fixture('loginLocators.json').then((login) => {
      cy.userLogin(users['standard'], users['password'])
        .visibility(login.products)
        .confirmText(login.products, 'Products')
    })

  })

  it('locked Out User', () => {
    cy.fixture('loginLocators.json').then((login) => {
      cy.userLogin(users['lockedOut'], users['password'])
        .visibility(login.lockedOutErrorMsg)
        .confirmText(login.lockedOutErrorMsg, 'Epic sadface: Sorry, this user has been locked out.')
    })
  })

  it('problem User', () => {
    cy.fixture('productsLocators.json').then((login) => {
      cy.userLogin(users['problemUser'], users['password'])
        .visibility(login.back_pack)
        .confirmText(login.back_pack, 'Sauce Labs Backpack')
    })
  })

  it('glitch User', () => {
    cy.fixture('productsLocators.json').then((login) => {
      cy.userLogin(users['glitchUSer'], users['password'])
        .visibility(login.back_pack)
        .confirmText(login.back_pack, 'Sauce Labs Backpack')
    })
  })
})