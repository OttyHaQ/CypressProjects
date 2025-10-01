// const { invoke } = require("cypress/types/lodash")


Cypress.Commands.add('userLogin', (email, password) => {
    cy.fixture('loginLocators.json').then((login) => {
        cy.get(login.userNameField).type(email)
            .get(login.passwordField).type(password)
            .get(login.loginBtn).click()
    })
})

Cypress.Commands.add('visibility', (element) => {
    cy.get(element).should('be.visible')
})

Cypress.Commands.add('confirmText', (element, msg) => {
    cy.get(element).should('have.text', msg)
})

Cypress.Commands.add('addItemToCart', (item) => {
    cy.get(item).click()
})

Cypress.Commands.add('input', (element, figure) => {
    cy.get(element).type(figure)
})

Cypress.Commands.add('validateItemTotal', () => {
    cy.fixture('shoppingLocators.json').then((shop) => {
        cy.get(shop.items_prices).should('be.visible')

        let total_item_Price = 0
        cy.get(shop.items_prices).each(($itemPrice) => {        //Extract individual item prices

            const itemPriceText = $itemPrice.text().trim();
            const itemPrice = parseFloat(itemPriceText.replace('$', ''))    // Extract price value using text content or data attribute
            cy.log('Item Price:', itemPrice)

            total_item_Price += itemPrice   //Accumulate individual prices into a variable (if needed)

            expect(itemPrice).to.be.greaterThan(0); // Assert positive price


        })

        const totalPriceElement = cy.get(shop.item_total)  // Get the items total element
        totalPriceElement.should('be.visible')
        totalPriceElement.invoke('text').then((text) => {       // Use then() to handle the resolved value of the promise returned by invoke('text')

            cy.log('Resolved Total Price Text:', text)

            const cleanedText = text.trim().replace('Item total: $', '') // Trim spaces from the text content and replace "$" with an empty string
            cy.log('Total Price Text:', cleanedText)

            const totalPrice = parseFloat(cleanedText)   // Convert the cleaned text to a number
            cy.log('Total Price:', totalPrice)


            expect(totalPrice).to.be.a('number').and.to.be.greaterThan(0) // Assert positive total price
            expect(total_item_Price).to.equal(totalPrice) // Assertion to confirm total item price is correct.
        })
    })
})


Cypress.Commands.add('validateTotal', () => {
    cy.fixture('shoppingLocators.json').then((shop) => {
        cy.get(shop.item_total).invoke('text').then((text) => {
            const cleanedText = text.trim().replace('Item total: $', '');
            const totalPrice = parseFloat(cleanedText);

            cy.get(shop.tax).invoke('text').then((text) => {
                const cleanedTaxText = text.trim().replace('Tax: $', '');
                const taxAmnt = parseFloat(cleanedTaxText);

                const fullTotalAmt = totalPrice + taxAmnt;

                cy.get(shop.total_price).invoke('text').then((text) => {
                    const cleanedTotalText = text.trim().replace('Total: $', '');
                    const totalAmt = parseFloat(cleanedTotalText);

                    expect(fullTotalAmt).to.equal(totalAmt);
                });
            });
        });
    });
});









// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })