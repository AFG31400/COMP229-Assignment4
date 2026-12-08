const { defineConfig } = require("cypress");

module.exports = defineConfig({
  video: true,
  e2e: {
    baseUrl: "https://comp229-assignment4-bkxi.onrender.com",
    supportFile: false,
    pageLoadTimeout: 120000
  }
});
