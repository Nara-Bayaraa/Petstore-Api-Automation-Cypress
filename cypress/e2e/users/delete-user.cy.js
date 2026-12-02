/**
 * User API - delete user.
 * Endpoint: DELETE /user/{username} on the public Petstore server.
 * Test data: "user" block in cypress/fixtures/user.json, with a unique username per run.
 * Quirk: the server is shared, so a fixed username can be deleted or changed by someone else mid-run.
 */
describe("User API - Delete User", () => {
  /**
   * Logs in before each test. The Swagger spec says only the logged-in user can delete a user.
   */
  beforeEach(() => {
    cy.loginUser();
  });

  /**
   * Creates its own user, deletes it, then checks GET returns 404 so a no-op delete can't pass.
   */
  it("[USER-001] should delete a user by username and verify it is gone", () => {
    cy.fixture("user.json").then((fixtureData) => {
      const user = { ...fixtureData.user, username: `deleteUser${Date.now()}` };
      // user holds the fixture "user" data with a unique username for this run

      cy.api({
        method: "POST",
        url: "/user",
        body: user,
        headers: { "Content-Type": "application/json" },
      }).then((createResponse) => {
        // createResponse holds the POST /user response
        expect(createResponse.status).to.be.oneOf([200, 201]);
      });

      cy.api({
        method: "DELETE",
        url: `/user/${user.username}`,
      }).then((deleteResponse) => {
        // deleteResponse holds the DELETE /user/{username} response
        expect(deleteResponse.status).to.eq(200);
      });

      cy.api({
        method: "GET",
        url: `/user/${user.username}`,
        failOnStatusCode: false,
      }).then((getResponse) => {
        // getResponse holds the GET /user/{username} response after the delete
        expect(getResponse.status).to.eq(404);
      });
    });
  });
});
