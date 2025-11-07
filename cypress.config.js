const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://front-end-acara-tan.vercel.app",
    video: false,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 8000,
    supportFile: "cypress/support/e2e.js",
  },
});
