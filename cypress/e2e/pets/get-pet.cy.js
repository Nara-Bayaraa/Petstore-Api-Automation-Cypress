/**
 * Pet API - get pet by ID, by status, and by tags.
 * Endpoints: GET /pet/{id}, /pet/findByStatus, /pet/findByTags on the public Petstore server.
 * Test data: "createPet" block in cypress/fixtures/pet.json.
 * Quirk: the server is shared, so a fixed pet ID can be deleted by someone else between runs.
 */
describe("Pet API - Get Pet", () => {
  /**
   * Reads the fixture status before each test so PET-002 searches for the status the fixture uses.
   */
  beforeEach(function () {
    cy.fixture("pet.json").then((data) => {
      this.petStatus = data.createPet.status;
      // this.petStatus holds the status value from the fixture
    });
  });

  /**
   * Creates its own pet first. The old fixed ID 1001 was deleted on the shared server and CI got 404.
   */
  it("[PET-001] should retrieve a pet by ID", () => {
    cy.createResource("pet.json", "createPet", "/pet").then((petId) => {
      // petId holds the unique ID of the pet this test just created
      cy.api({
        method: "GET",
        url: `/pet/${petId}`,
      }).then((response) => {
        // response holds the GET /pet/{id} response
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("id", petId);
      });
    });
  });

  it("[PET-002] should retrieve a pet By Status", function () {
    cy.api({
      method: "GET",
      url: `/pet/findByStatus?status=${this.petStatus}`,
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an("array");
      response.body.forEach((pet) => {
        expect(pet).to.have.property("status", this.petStatus);
      });
    });
  });

  it("[PET-003] should retrive a pet By Tags", () => {
    cy.api({
      method: "GET",
      url: "/pet/findByTags?tags=white and black",
    }).then((response) => {
      expect(response.status).to.eq(200);
      cy.log(JSON.stringify(response.body));
    });
  });
});
