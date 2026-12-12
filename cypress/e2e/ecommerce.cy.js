import LoginPage from '../pages/LoginPage'
import ProductPage from '../pages/ProductPage'
import CheckoutPage from '../pages/CheckoutPage'
const checkoutPage = new CheckoutPage()
const loginPage = new LoginPage()
const productPage = new ProductPage()

describe('E-commerce Flow', () => {

  it('Add Product to Cart', () => {

    cy.fixture('userData').then((data) => {

      loginPage.visit()

      loginPage.login(
        data.user.username,
        data.user.password
      )

      productPage.addBackpackToCart()

      productPage.openCart()

      cy.contains('Sauce Labs Backpack')
        .should('be.visible')

        checkoutPage.clickCheckout()
        checkoutPage.enterCustomerDetails(
          data.customer.firstName,
          data.customer.lastName,   
          data.customer.postalCode
        )

        checkoutPage.clickContinue() 

        checkoutPage.clickFinish()

        cy.contains('Thank you for your order!')
        .should('be.visible')
       }) 

  })

})