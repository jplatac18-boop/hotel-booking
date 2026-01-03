// cypress.config.js
const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173', // ajusta a 5173 en Vite
    setupNodeEvents(on, config) {
      // eventos si los necesitas
    },
  },
})
