# 🐾 🐶 Petstore API Cypress Automation

REST API test automation for the [Swagger Petstore API](https://petstore.swagger.io/), built with Cypress and JavaScript. Covers full CRUD operations across pets, store orders, and user endpoints with parallel execution and automated CI runs.

Live API under test: https://petstore.swagger.io/v2

## Why this project

I built this project to demonstrate clean, focused REST API automation using Cypress as the API client. While Cypress is best known for UI testing, it is a powerful API testing tool when used well. This suite shows how to structure modular API tests by feature domain, manage test data through fixtures, run tests in parallel for speed, and wire everything into a daily GitHub Actions pipeline that mirrors how production QA teams operate.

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
| GitHub Actions    | CI/CD pipeline                      |

## Skills demonstrated

- REST API automation with Cypress
- Full CRUD coverage across pets, store, and user domains
- Modular test organization by feature area
- Reusable test data with fixtures
- Environment variable support for multiple environments
- Parallel test execution for fast CI feedback
- Multi job CI workflow with artifact uploads
- Scheduled nightly runs with cron expressions
- HTML report generation and merging

## Test coverage

API test specs organized by domain.

**Pet endpoints.** Add new pet, find by ID, update existing pet, find by status, delete pet, upload image.

**Store endpoints.** Place order, find order by ID, delete order, get inventory by status.

**User endpoints.** Create user, login, logout, get user by username, update user, delete user.

Every test validates HTTP status codes and response body fields against expected values. Negative scenarios cover invalid IDs, missing required fields, and unauthorized requests.

## Project structure

```
Petstore-Api/
├── cypress/
│   ├── e2e/
│   │   ├── pets/
│   │   ├── store/
│   │   └── users/
│   ├── fixtures/
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── .env
├── cypress.config.js
├── package.json
└── README.md
```

## How to run

**Prerequisites:** Node.js 18 or higher, npm 9 or higher.

Clone the repo:

```bash
git clone https://github.com/Nara-Bayaraa/Petstore-Api-Automation-Cypress.git
cd Petstore-Api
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

Merge and generate HTML report after a parallel run:

```bash
npm run merge:reports
npm run generate:report
npx serve cypress/reports/html
```

| Report           | Path                               |
| ---------------- | ---------------------------------- |
| HTML report      | `cypress/reports/html/report.html` |
| Merged JSON      | `cypress/reports/mochawesome.json` |
| Raw JSON results | `cypress/reports/mochawesome/`     |

## Key npm scripts

```json
"scripts": {
  "cy:open": "cypress open",
  "cy:run": "cypress run --browser chrome",
  "cy:parallel": "cypress-parallel -s cy:run -t 5 -d 'cypress/e2e/**/*.cy.js'",
  "clean:reports": "rm -rf cypress/reports",
  "pretest": "npm run clean:reports",
  "merge:reports": "mochawesome-merge cypress/reports/mochawesome/*.json > cypress/reports/mochawesome.json",
  "generate:report": "marge cypress/reports/mochawesome/*.json -f report -o cypress/reports/html",
  "test:report": "npm run cy:run || true && npm run merge:reports && npm run generate:report"
}
```

## Automated CI schedule

The test suite runs automatically every day at 5:00 AM CST via a scheduled GitHub Actions workflow. Nightly runs catch API regressions early without manual intervention. Reports are uploaded as workflow artifacts and accessible from the GitHub Actions logs.

```yaml
schedule:
  - cron: "0 11 * * *" # 5:00 AM Chicago time
```

## Continuous integration

The CI pipeline runs three parallel jobs, one per domain (pets, store, users). Each job runs independently, fails independently, and uploads its own report artifact, making it easy to identify which API surface broke.

```yaml
name: Parallel API Test Build

on:
  schedule:
    - cron: "0 11 * * *" # 5:00 AM Chicago time
  workflow_dispatch:
  pull_request:
    types: [opened, reopened, edited, synchronize]
  push:
    branches: [main]

jobs:
  Pets-Test:
    runs-on: ubuntu-22.04
    steps:
      - uses: actions/checkout@v4.2.0
      - uses: cypress-io/github-action@v6.6.1
      - run: npm ci
      - run: mkdir -p reports/mochawesome
      - name: Run Pet Tests
        run: npx cypress run --spec "cypress/e2e/pets/**/*.cy.js"
      - name: Upload Pets Report
        uses: actions/upload-artifact@v4
        with:
          name: pets-report
          path: reports/

  Store-Test:
    runs-on: ubuntu-22.04
    steps:
      - uses: actions/checkout@v4.2.0
      - uses: cypress-io/github-action@v6.6.1
      - run: npm ci
      - run: mkdir -p reports/mochawesome
      - name: Run Store Tests
        run: npx cypress run --spec "cypress/e2e/store/**/*.cy.js"
      - name: Upload Store Report
        uses: actions/upload-artifact@v4
        with:
          name: store-report
          path: reports/

  Users-Test:
    runs-on: ubuntu-22.04
    steps:
      - uses: actions/checkout@v4.2.0
      - uses: cypress-io/github-action@v6.6.1
      - run: npm ci
      - name: Run Users Tests
        run: npx cypress run --spec "cypress/e2e/users/**/*.cy.js"
      - name: Upload Users Report
        uses: actions/upload-artifact@v4
        with:
          name: users-report
          path: reports/
```

## Test data management

Test payloads such as new pet objects, order data, and user registration bodies live in `cypress/fixtures/` as JSON files. This keeps test specs focused on assertions and makes it easy to update test data without touching test logic.

Environment specific values such as the base API URL are managed through a `.env` file, allowing the same suite to target different environments without code changes.

## Related project

For an example of API testing with JSON schema validation using AJV, see my [Parabank Cypress JavaScript](https://github.com/Nara-Bayaraa/parabank-cypress-javascript) project, which validates response shapes against schemas on every API call.

## Roadmap

- Add JSON schema validation with AJV for response contract testing
- Expand negative scenario coverage including malformed payloads and edge cases
- Add API performance tests for response time SLAs
- Integrate with Postman collections for cross tool validation

## Author

Nara Bayaraa, QA Automation Engineer based in Chicago, IL

- GitHub: https://github.com/Nara-Bayaraa
- LinkedIn: https://linkedin.com/in/Nara-Bayaraa
- Email: nara.byra@gmail.com

## License

This project is licensed under the MIT License.

---

**Happy Testing! 🚀**

---
