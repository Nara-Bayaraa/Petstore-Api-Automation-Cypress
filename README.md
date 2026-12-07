# Petstore API Automation (Cypress)

[![CI](https://github.com/Nara-Bayaraa/Petstore-Api-Automation-Cypress/actions/workflows/parallel-test-build.yml/badge.svg)](https://github.com/Nara-Bayaraa/Petstore-Api-Automation-Cypress/actions/workflows/parallel-test-build.yml)

Cypress API tests for the Swagger Petstore, a demo e-commerce-style REST API. Built to stay trustworthy on a shared public server anyone can change: Delete tests Create their own records and confirm removal with a GET that must return 404.

Live API under test: https://petstore.swagger.io/v2

## Engineering decisions

- **Delete tests own their data.** Each one creates the record it deletes, so other users of the shared server cannot break it. The user delete test builds a unique username for the same reason.
- **Deletes are verified, not assumed.** DELETE must return 200, then a GET on the same id must return 404. A delete that does nothing fails.
- **Every test runs once in CI.** Three parallel jobs (pets, store, users) each run only their own spec folder through the `spec` input of `cypress-io/github-action`.
- **No scheduled runs.** The public server is unstable, so a nightly run turned the badge red for reasons outside this code. Push, pull request, and manual runs stay.
- **Gaps are listed, not hidden.** Six tests that check the status code only are tracked under [Known issues](#known-issues).

## Tech stack

| Tool                         | Purpose                              |
| ---------------------------- | ------------------------------------ |
| Cypress, JavaScript, Node.js | API requests and assertions          |
| cypress-parallel             | Parallel local runs                  |
| Mochawesome, mochawesome-merge | HTML reports, merged across runs   |
| dotenv                       | Environment variables                |
| ESLint, Prettier             | Linting with `eslint-plugin-cypress`, formatting |
| GitHub Actions               | CI, 3 parallel jobs                  |

## Test coverage

19 tests across 11 spec files, organized by domain.

**Pets.** Add pet, upload image, update via form data, update by ID, find by ID, find by status, find by tags, delete pet.

**Store.** Place order, find order by ID, delete order, get inventory.

**Users.** Create user, create multiple users, login, logout, get user, update user, delete user.

Most tests check the status code and response body fields. Six check the status code only, listed under Known issues. Coverage is happy path only, and negative scenarios are on the roadmap.

Test payloads live in `cypress/fixtures/` as JSON. The base URL comes from `.env`, so the same suite can target another environment without code changes.

## How to run

**Prerequisites:** Node.js 18 or higher, npm 9 or higher.

```bash
git clone https://github.com/Nara-Bayaraa/Petstore-Api-Automation-Cypress.git
cd Petstore-Api-Automation-Cypress
npm install
```

```bash
npm run cy:open       # Cypress GUI
npm run cy:run        # all tests, headless
npm run cy:parallel   # all tests, 4 threads
npm run test:pets     # one domain: test:pets, test:store, test:user
npm run lint          # ESLint
```

## Reports

Run the suite and build the HTML report in one step. The `pretest:report` hook clears old results first, so the report only holds the latest run.

```bash
npm run test:report
```

The report is written to `reports/html/report.html`. In CI, each job uploads its own report as a workflow artifact.

## CI

The workflow in [`.github/workflows/parallel-test-build.yml`](.github/workflows/parallel-test-build.yml) runs on every push and pull request to `main`, and by hand from the Actions tab. Pets, store, and users run as separate jobs, so a failure points straight at the API area that broke.

## Known issues

**Status-only tests.** These pass whenever the endpoint answers 200, so they would not catch a wrong response body.

| Spec                    | Test                 | Missing check                                       |
| ----------------------- | -------------------- | --------------------------------------------------- |
| `pets/post-pet.cy.js`   | PET-002 upload image | Response `message` should confirm the uploaded file |
| `pets/get-pet.cy.js`    | PET-003 find by tags | Every returned pet should carry the requested tag   |
| `store/get-store.cy.js` | STORE-001 inventory  | Body should be an object of status counts           |
| `users/put-user.cy.js`  | USER-001 update user | A GET after the update should return the new fields |
| `users/get-user.cy.js`  | USER-002 login       | Response `message` should contain the session       |
| `users/get-user.cy.js`  | USER-003 logout      | Response `message` should confirm the logout        |

**Shared public server.** Anyone can change or delete the same records. A failure with no code change is worth one rerun before debugging.

## Roadmap

- JSON schema validation with AJV for response contract testing
- Negative scenarios: invalid IDs, malformed payloads, unauthorized requests
- Response time checks against SLAs

For schema validation already in place, see [Parabank Cypress JavaScript](https://github.com/Nara-Bayaraa/Parabank-Cypress-JavaScript), which validates response shapes with AJV on every API call.

## Author

Nara Bayaraa, QA Automation Engineer, Chicago, IL

- GitHub: https://github.com/Nara-Bayaraa
- LinkedIn: https://linkedin.com/in/Nara-Bayaraa
- Email: nara.byra@gmail.com

## License

MIT. See [LICENSE](LICENSE).
