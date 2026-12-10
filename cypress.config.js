const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com",
    video: false,
    viewportWidth: 1280,
    viewportHeight: 720,
  },
});