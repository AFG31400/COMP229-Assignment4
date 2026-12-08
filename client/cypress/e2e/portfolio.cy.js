describe("Portfolio E2E Testing", () => {
  it("Loads the homepage and tests navigation", () => {
    cy.visit("/");
    cy.contains("h1", "Home Page").should("be.visible");
    cy.contains("Mission:").should("be.visible");

    cy.contains("a", "About me").click();
    cy.location("pathname").should("not.eq", "/");

    cy.contains("a", /^Home$/).click();
    cy.contains("h1", "Home Page").should("be.visible");

    cy.screenshot("Portfolio-E2E-Passed");
  });
});
