# SauceDemo Cypress Tests

End-to-end tests for [SauceDemo](https://www.saucedemo.com) written with [Cypress](https://www.cypress.io/) and JavaScript.

![Cypress Tests](https://github.com/EminHamzagic/saucedemo-cypress-tests/actions/workflows/cypress.yml/badge.svg)

## What is tested

All tests use `standard_user`:

1. **Successful login:** user lands on the inventory page
2. **Failed login:** wrong password shows an error message
3. **Cart:** adding 2 items updates the cart badge to 2
4. **Checkout:** full purchase flow ending on the "Thank you for your order!" page

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer (includes npm)
- Git
- Google Chrome (for the default run; Cypress also ships with Electron)

Check your versions:

```bash
node -v
npm -v
```

## Setup

```bash
git clone https://github.com/<your-username>/saucedemo-cypress-tests.git
cd saucedemo-cypress-tests
npm install
```

`npm install` downloads Cypress and the other dependencies. The first install can take a few minutes because Cypress downloads its binary.

## Running the tests

**Headless (terminal):**

```bash
npm run cy:run
```

**Interactive (Cypress app):**

```bash
npm run cy:open
```

Then choose **E2E Testing**, pick a browser, and click `saucedemo.cy.js`.

## Project structure

```
.
├── .github/workflows/cypress.yml   # CI workflow
├── cypress/
│   ├── e2e/saucedemo.cy.js         # the 4 tests
│   └── support/
│       ├── commands.js             # custom cy.login() command
│       └── e2e.js                  # loads custom commands
├── screenshots/                    # bug report screenshots
├── BUGS.md                         # bugs found with problem_user
├── cypress.config.js               # Cypress configuration
└── package.json
```

## Continuous integration

A GitHub Actions workflow (`.github/workflows/cypress.yml`) runs the full suite on every push. It must pass for `standard_user`.

## Bugs found

Two bugs found while testing as `problem_user` are documented in [BUGS.md](BUGS.md).

## Video walkthrough

[Watch the 5-minute walkthrough](https://www.loom.com/share/5648dc79b9b5484dae1cabd38c6b35d7)

## What I'd test next

With more time I would add:

- **Other users:** `locked_out_user`, `performance_glitch_user`, `error_user` and `visual_user`
- **Checkout validation:** each empty-field error (first name, last name, postal code)
- **Cart behaviour:** removing items, and cart persistence after a page refresh
- **Sorting and filtering:** name and price order on the inventory page
- **Logout and access control:** visiting protected pages without logging in
- **Visual regression testing:** to catch layout and image problems
- **Cross-browser and responsive runs:** Firefox, Edge and mobile viewports
- **Accessibility checks:** using `cypress-axe`
- **Page Object pattern:** refactoring selectors and actions to reduce duplication
