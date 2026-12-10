describe("SauceDemo - standard_user", () => {
  it("logs in successfully", () => {
    cy.login();
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_item").should("have.length.greaterThan", 0);
  });

  it("shows an error on login with a wrong password", () => {
    cy.login("standard_user", "wrong_password");
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain", "Username and password do not match");
    cy.url().should("not.include", "/inventory.html");
  });

  it("adds 2 items to the cart and checks the cart count", () => {
    cy.login();
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    cy.get('[data-test="shopping-cart-badge"]').should("have.text", "2");
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get(".cart_item").should("have.length", 2);
  });

  it("completes a full checkout and lands on the Thank you page", () => {
    cy.login();
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="firstName"]').type("Jane");
    cy.get('[data-test="lastName"]').type("Doe");
    cy.get('[data-test="postalCode"]').type("11000");
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="finish"]').click();
    cy.url().should("include", "/checkout-complete.html");
    cy.get('[data-test="complete-header"]').should("have.text", "Thank you for your order!");
  });
});