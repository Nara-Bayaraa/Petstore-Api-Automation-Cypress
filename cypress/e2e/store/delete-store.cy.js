describe("Store API - delete order", () => {
  it("[STORE-001] should delete a order by ID", () => {
    cy.createResource("order.json", "deleteCreatedOrder", "/store/order").then((id) => {
      cy.api({
        method: "DELETE",
        url: `/store/order/${id}`,
      }).then((deleteResponse) => {
        expect(deleteResponse.status).to.eq(200);
      });

      cy.api({
        method: "GET",
        url: `/store/order/${id}`,
        failOnStatusCode: false,
      }).then((getResponse) => {
        expect(getResponse.status).to.eq(404);
      });
    });
  });
});
