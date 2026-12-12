class CheckoutPage {

    clickCheckout() {
        cy.get('#checkout').click();
    }

enterCustomerDetails(firstName, lastName, postalCode) {
        cy.get('#first-name').type(firstName);
        cy.get('#last-name').type(lastName);
        cy.get('#postal-code').type(postalCode);
    }
    clickContinue() {
        cy.get('#continue').click();
    }   

clickFinish() {
        cy.get('#finish').click();
    }
}

export default CheckoutPage

