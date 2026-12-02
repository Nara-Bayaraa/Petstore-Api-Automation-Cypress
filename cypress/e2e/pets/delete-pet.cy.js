describe("Pet API - Delete Pet", () => {
  it("[PET-001] should delete a pet by ID", () => {
    cy.createResource("pet.json", "pet", "/pet").then((id) => {
      cy.api({
        method: "DELETE",
        url: `/pet/${id}`,
        headers: {
          api_key: Cypress.env("API_KEY"),
        },
      }).then((deleteResponse) => {
        expect(deleteResponse.status).to.eq(200);
      });

      cy.api({
        method: "GET",
        url: `/pet/${id}`,
        failOnStatusCode: false,
      }).then((getResponse) => {
        expect(getResponse.status).to.eq(404);
      });
    });
  });
});
