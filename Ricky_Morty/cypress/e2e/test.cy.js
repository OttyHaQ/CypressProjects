describe('Validations', () => {

  beforeEach(() => {
    cy.visit("https://d28dp6fycxce58.cloudfront.net/");
  })

  it('Search for a specific character by first name', () => {
    cy.fixture('locators.json').then((loc) =>{
      cy.get(loc.name_field).type('Jerry')
        .get(loc.character).should('be.visible')
        .get(loc.character).should('have.text', 'Jerry Smith')
    })   
  })

  it('Filter characters by a specific location', () => {
    cy.fixture('locators.json').then((loc) =>{
      cy.get(loc.location_field).select('Abadango')
        .get(loc.character).should('be.visible')
        .get(loc.character).should('have.text', 'Abadango Cluster Princess')
    })   
  })

  it('Add to Favourites', () => {
    cy.fixture('locators.json').then((loc) =>{
      cy.get(loc.first_character).click()
        .get(loc.favourites).click()
        .get(loc.character).should('have.text', 'Rick Sanchez')
    })   
  })

  it('Remove from Favourites', () => {
    cy.fixture('locators.json').then((loc) =>{
      cy.get(loc.first_character).click()
        .get(loc.favourites).click()
        .get(loc.character).should('have.text', 'Rick Sanchez')
        .get(loc.character).click()
        .get(loc.character).should('not.exist')
        .get(loc.list).click()
        .get(loc.first_character).should('be.visible')
    })   
  })
})
