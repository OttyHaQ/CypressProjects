

const users = Cypress.env('USERS')
const buyer = Cypress.env('BUYER')


describe('Shopping E2E', () => {

    it('validate that user can add  to cart', () => {
        cy.userLogin(users['standard'], users['password'])

        cy.fixture('shoppingLocators.json').then((shop) => {
            cy.addItemToCart(shop.back_pack)
                .addItemToCart(shop.bike_light)
                .addItemToCart(shop.bolt_tshirt)
                .get(shop.cart).click()
                .confirmText(shop.title, 'Your Cart')
                .confirmText(shop.item_count, '3')
        })

    })

    it('validate that user can continue shopping from the cart', () => {
        cy.userLogin(users['standard'], users['password'])

        cy.fixture('shoppingLocators.json').then((shop) => {
            cy.addItemToCart(shop.back_pack)
                .addItemToCart(shop.bike_light)
                .addItemToCart(shop.bolt_tshirt)
                .get(shop.cart).click()
                .get(shop.continue_shopping_Btn).click()
                .confirmText(shop.title, 'Products')
                .confirmText(shop.item_count, '3')
        })

    })

    it('validate that user can continue to checkout', () => {
        cy.userLogin(users['standard'], users['password'])

        cy.fixture('shoppingLocators.json').then((shop) => {
            cy.addItemToCart(shop.back_pack)
                .addItemToCart(shop.bike_light)
                .addItemToCart(shop.bolt_tshirt)
                .get(shop.cart).click()
                .get(shop.checkout_Btn).click()
                .confirmText(shop.title, 'Checkout: Your Information')
        })

    })

    it('validate that user can input information and proceed to overview page', () => {
        cy.userLogin(users['standard'], users['password'])

        cy.fixture('shoppingLocators.json').then((shop) => {
            cy.addItemToCart(shop.back_pack)
                .addItemToCart(shop.bike_light)
                .addItemToCart(shop.bolt_tshirt)
                .get(shop.cart).click()
                .get(shop.checkout_Btn).click()
                .input(shop.firstName_field, buyer['name'])
                .input(shop.lastName_field, buyer['surname'])
                .input(shop.zipCode_field, buyer['zipCode'])
                .get(shop.continue_Btn).click()
                .confirmText(shop.title, 'Checkout: Overview')
        })

    })

    it('validate that user can return to the cart from the information page', () => {
        cy.userLogin(users['standard'], users['password'])

        cy.fixture('shoppingLocators.json').then((shop) => {
            cy.addItemToCart(shop.back_pack)
                .addItemToCart(shop.bike_light)
                .addItemToCart(shop.bolt_tshirt)
                .get(shop.cart).click()
                .get(shop.checkout_Btn).click()
                .get(shop.cancel_Btn).click()
                .confirmText(shop.title, 'Your Cart')
        })

    })

    it('validate that user can not proceed without inputting information', () => {
        cy.userLogin(users['standard'], users['password'])

        cy.fixture('shoppingLocators.json').then((shop) => {
            cy.addItemToCart(shop.back_pack)
                .addItemToCart(shop.bike_light)
                .addItemToCart(shop.bolt_tshirt)
                .get(shop.cart).click()
                .get(shop.checkout_Btn).click()
                .get(shop.continue_Btn).click()
                .confirmText(shop.errMsg, 'Error: First Name is required')
                .input(shop.firstName_field, buyer['name'])
                .get(shop.continue_Btn).click()
                .confirmText(shop.errMsg, 'Error: Last Name is required')
                .input(shop.lastName_field, buyer['surname'])
                .get(shop.continue_Btn).click()
                .confirmText(shop.errMsg, 'Error: Postal Code is required')
        })

    })

    it.only('validate overview page and finish', () => {
        cy.userLogin(users['standard'], users['password'])

        cy.fixture('shoppingLocators.json').then((shop) => {
            cy.addItemToCart(shop.back_pack)
                .addItemToCart(shop.bike_light)
                .addItemToCart(shop.bolt_tshirt)
                .get(shop.cart).click()
                .get(shop.checkout_Btn).click()
                .input(shop.firstName_field, buyer['name'])
                .input(shop.lastName_field, buyer['surname'])
                .input(shop.zipCode_field, buyer['zipCode'])
                .get(shop.continue_Btn).click()
                .confirmText(shop.title, 'Checkout: Overview')
                .confirmText(shop.payment_info, 'SauceCard #31337')
                .confirmText(shop.shipping_info, 'Free Pony Express Delivery!')
                .validateItemTotal()
                .validateTotal()
        })

    })

})