# 🐾 🐶 Petstore API Cypress Automation

[![CI](https://github.com/Nara-Bayaraa/Petstore-Api-Automation-Cypress/actions/workflows/parallel-test-build.yml/badge.svg)](https://github.com/Nara-Bayaraa/Petstore-Api-Automation-Cypress/actions/workflows/parallel-test-build.yml)

REST API test automation for the [Swagger Petstore API](https://petstore.swagger.io/), built with Cypress and JavaScript. Covers full CRUD operations across pets, store orders, and user endpoints with parallel execution and automated CI runs.

Live API under test: https://petstore.swagger.io/v2

## Why this project

I built this project to demonstrate clean, focused REST API automation using Cypress as the API client. While Cypress is best known for UI testing, it is a powerful API testing tool when used well. This suite shows how to structure modular API tests by feature domain, manage test data through fixtures, run tests in parallel for speed, and wire everything into a GitHub Actions pipeline that mirrors how production QA teams operate.

## Tech stack

| Tool              | Purpose                             |
| ----------------- | ----------------------------------- |
| Cypress           | API request and assertion framework |
| JavaScript        | Programming language (CommonJS)     |
| Node.js           | JavaScript runtime                  |
| cypress-parallel  | Parallel test execution             |
| Mochawesome       | HTML test reporting                 |
| mochawesome-merge | Merge parallel report output        |
| dotenv            | Environment variable management     |
| ESLint            | Static analysis (flat config)       |
| Prettier          | Code formatting                     |
| GitHub Actions    | CI/CD pipeline                      |

## Skills demonstrated

- REST API automation with Cypress
- Full CRUD coverage across pets, store, and user domains
- Modular test organization by feature area
- Reusable test data with fixtures
- Environment variable support for multiple environments
- Parallel test execution for fast CI feedback
- Multi job CI workflow with artifact uploads
- HTML report generation and merging

## Test coverage

19 tests across 11 spec files, organized by domain.

**Pet endpoints.** Add new pet, upload pet image, update pet via form data, update existing pet by ID, find by ID, find by status, find by tags, delete pet.

**Store endpoints.** Place order, find order by ID, delete order, get inventory by status.

**User endpoints.** Create user, create multiple users, login, logout, get user by username, update user, delete user.

Most tests validate HTTP status codes and response body fields against expected values. Six tests currently check the status code only, listed under Known issues below. Coverage is happy path only, and negative scenarios are on the roadmap.

## Project structure

```
Petstore-Api-Automation-Cypress/
├── .github/
│   └── workflows/
│       └── parallel-test-build.yml
├── cypress/
│   ├── e2e/
│   │   ├── pets/
│   │   ├── store/
│   │   └── users/
│   ├── fixtures/
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── reports/
├── .env
├── .prettierrc
├── cypress.config.js
├── eslint.config.js
├── package.json
└── README.md
```

## How to run

**Prerequisites:** Node.js 18 or higher, npm 9 or higher.

Clone the repo:

```bash
git clone https://github.com/Nara-Bayaraa/Petstore-Api-Automation-Cypress.git
cd Petstore-Api-Automation-Cypress
```

Install dependencies:

```bash
npm install
```

Open Cypress GUI:

```bash
npm run cy:open
```

Run all tests headless:

```bash
npm run cy:run
```

Run all tests in parallel:

```bash
npm run cy:parallel
```

Run a specific feature area:

```bash
npx cypress run --spec "cypress/e2e/pets/**/*.cy.js"
npx cypress run --spec "cypress/e2e/store/**/*.cy.js"
npx cypress run --spec "cypress/e2e/users/**/*.cy.js"
```

## Reports

Run the suite and build the HTML report in one step. Old reports are cleaned first by the `pretest:report` hook, so the report only holds the latest run:

```bash
npm run test:report
```

Merge and generate HTML report after a parallel run:

```bash
npm run merge:reports
npm run generate:report
npx serve reports/html
```

| Report           | Path                       |
| ---------------- | -------------------------- |
| HTML report      | `reports/html/report.html` |
| Merged JSON      | `reports/mochawesome.json` |
| Raw JSON results | `reports/mochawesome/`     |

## Key npm scripts

```json
"scripts": {
  "cy:open": "cypress open",
  "cy:run": "cypress run",
  "cy:parallel": "cypress-parallel -s cy:run -t 4 -d 'cypress/e2e/**/*.cy.js' -e '**/*.DS_Store'",
  "clean:reports": "rm -rf reports",
  "pretest:report": "npm run clean:reports",
  "merge:reports": "mochawesome-merge reports/mochawesome/*.json > reports/mochawesome.json",
  "generate:report": "marge reports/mochawesome.json -f report -o reports/html",
  "test:report": "npm run cy:run || true && npm run merge:reports && npm run generate:report",
  "lint": "eslint .",
  "format": "prettier --write ."
}
```

## Code quality

ESLint (flat config) with `eslint-plugin-cypress` catches Cypress-specific mistakes a generic linter misses, and Prettier keeps formatting consistent.

```bash
npm run lint
npm run format
```

## CI triggers

The workflow runs on every push and pull request to `main`, and can be started by hand from the Actions tab (`workflow_dispatch`). Reports are uploaded as workflow artifacts and accessible from the Actions logs.

There is no daily scheduled run. The suite tests the public Swagger Petstore demo server, which is shared by everyone and often unstable, so scheduled runs failed for reasons outside this code. To bring the schedule back, add a `schedule` trigger with a cron expression to `.github/workflows/parallel-test-build.yml`.

## Continuous integration

The CI pipeline runs three parallel jobs, one per domain (pets, store, users). Each job runs independently, fails independently, and uploads its own report artifact, making it easy to identify which API surface broke.

In each job the official `cypress-io/github-action` installs dependencies with a cache and runs only that job's spec folder through its `spec` input, so every test runs once per pipeline.

One representative job is shown below. The Store and Users jobs are identical apart from the spec glob and artifact name. See [`.github/workflows/parallel-test-build.yml`](.github/workflows/parallel-test-build.yml) for the full workflow.

```yaml
jobs:
  Pets-Test:
    runs-on: ubuntu-22.04
    steps:
      - name: Checkout code
        uses: actions/checkout@v4.2.0
      - name: Clean reports folder
        run: rm -rf reports
      - name: Recreate reports folder
        run: mkdir -p reports/mochawesome
      - name: Run Pet Tests
        uses: cypress-io/github-action@v6.6.1
        with:
          spec: cypress/e2e/pets/**/*.cy.js
      - name: Upload Pets Report
        uses: actions/upload-artifact@v4
        with:
          name: pets-report
          path: reports/
```

## Test data management

Test payloads such as new pet objects, order data, and user registration bodies live in `cypress/fixtures/` as JSON files. This keeps test specs focused on assertions and makes it easy to update test data without touching test logic.

Environment specific values such as the base API URL are managed through a `.env` file, allowing the same suite to target different environments without code changes.

## Known issues

**Status-only tests.** These tests assert the status code only. They pass whenever the endpoint answers 200, so they would not catch a wrong response body.

| Spec                    | Test                  | Missing check                                          |
| ----------------------- | --------------------- | ------------------------------------------------------ |
| `pets/post-pet.cy.js`   | PET-002 upload image  | Response `message` should confirm the uploaded file    |
| `pets/get-pet.cy.js`    | PET-003 find by tags  | Every returned pet should carry the requested tag      |
| `store/get-store.cy.js` | STORE-001 inventory   | Body should be an object of status counts              |
| `users/put-user.cy.js`  | USER-001 update user  | A GET after the update should return the new fields    |
| `users/get-user.cy.js`  | USER-002 login        | Response `message` should contain the session          |
| `users/get-user.cy.js`  | USER-003 logout       | Response `message` should confirm the logout           |

**Shared public server.** The Petstore demo server is shared by everyone, so other users can change or delete the same records. Tests that delete data create their own record first. A failure with no code change is worth one rerun before debugging.

## Related project

For an example of API testing with JSON schema validation using AJV, see my [Parabank Cypress JavaScript](https://github.com/Nara-Bayaraa/parabank-cypress-javascript) project, which validates response shapes against schemas on every API call.

## Roadmap

- Add JSON schema validation with AJV for response contract testing
- Add negative scenario coverage including invalid IDs, malformed payloads, and unauthorized requests
- Add API performance tests for response time SLAs
- Integrate with Postman collections for cross tool validation

## Author

Nara Bayaraa, QA Automation Engineer based in Chicago, IL

- GitHub: https://github.com/Nara-Bayaraa
- LinkedIn: https://linkedin.com/in/Nara-Bayaraa
- Email: narabyra@gmail.com

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

**Happy Testing! 🚀**

---
