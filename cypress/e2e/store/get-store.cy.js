describe("Store API - Get Store Inventory", () => {
  it("[STORE-001] should return pet inventories by status", () => {
    cy.api({
      method: "GET",
      url: "/store/inventory",
    }).then((response) => {
      expect(response.status).to.eq(200);
      cy.log(JSON.stringify(response.body));
    });
  });

  it("[STORE-002] retrieve purchase order by ID", () => {
    cy.createResource("order.json", "createOrder", "/store/order").then((orderId) => {
      // orderId holds the id of the order this test just created
      cy.api({
        method: "GET",
        url: `/store/order/${orderId}`,
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("id", orderId);
        expect(response.body).to.have.property("petId");
        cy.log(JSON.stringify(response.body));
      });
    });
  });
});