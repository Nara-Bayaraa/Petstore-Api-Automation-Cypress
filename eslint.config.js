const js = require("@eslint/js");
const cypressPlugin = require("eslint-plugin-cypress");
const globals = require("globals");

module.exports = [
  {
    ignores: [
      "node_modules/**",
      "reports/**",
      "cypress/reports/**",
      "cypress/screenshots/**",
      "cypress/videos/**",
      "cypress/downloads/**",
    ],
  },
  js.configs.recommended,
  {
    files: ["cypress.config.js", "eslint.config.js"],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    files: ["cypress/e2e/**/*.cy.js", "cypress/support/**/*.js"],
    plugins: {
      cypress: cypressPlugin,
    },
    languageOptions: {
      sourceType: "module",
      globals: {
        ...cypressPlugin.configs.recommended.languageOptions.globals,
        ...globals.node,
      },
    },
    rules: {
      ...cypressPlugin.configs.recommended.rules,
    },
  },
];
