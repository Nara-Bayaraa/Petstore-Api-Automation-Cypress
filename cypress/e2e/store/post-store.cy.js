describe("Store API - Create Order", () => {
  it("[STORE-001] should place a new order in the store", () => {
    cy.fixture("order.json").then((orderPayload) => {
      const order = orderPayload.createOrder;
      cy.api({
        method: "POST",
        url: "/store/order",
        body: order,
        headers: { "Content-Type": "application/json" },
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("id", order.id);
        expect(response.body).to.have.property("petId", order.petId);
      });
    });
  });
});
