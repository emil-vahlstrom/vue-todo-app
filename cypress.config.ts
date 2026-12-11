import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    specPattern: 'cypress/e2e/**/*.cy.ts',
  },

  component: {
    devServer: {
      framework: "vue",
      bundler: "vite",
    },
    specPattern: 'cypress/component/**/*.cy.ts',
  },
});
