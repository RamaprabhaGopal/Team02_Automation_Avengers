# Team02_Automation_Avengers

UI test automation framework for the LMS Portal, built with Playwright and Gherkin (BDD).

## Tech Stack

- Playwright (`@playwright/test`) for browser automation and test execution
- `playwright-bdd` to generate Playwright tests from Gherkin feature files
- Allure (`allure-playwright`, `allure-commandline`) for reporting
- Winston with daily rotating files for logging
- `xlsx` for Excel test data
- `sharp` and `tesseract.js` for image processing and OCR checks
- `dotenv` for environment configuration

## Project Structure

```text
.
├── features/            # Gherkin feature files
├── steps/               # Step definitions
├── pages/               # Page objects (LoginPage, HomePage, ProgramPage, BatchPage, LogoutPage)
├── utils/               # Credentials, logger, helpers
├── test-data/           # Excel and other test data
├── fixtures.js          # Playwright-BDD fixtures and session restore
├── global-setup.js      # One-time login that saves the session
├── playwright.config.js # Playwright and BDD configuration
├── .auth/               # Saved session (git-ignored)
└── .env                 # Environment variables (git-ignored)
```


## Setup

1. Install Node.js and clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```
4. Create a `.env` file in the project root:
   ```env
   BASE_URL=<LMS portal URL>
   ```
   Add the valid login credentials expected by `utils/credentials.js`.

## Running Tests

| Purpose | Command |
|---|---|
| Run all tests | `npm test` |
| Run headed | `npm run test:ui` |
| Single browser, serial | `npx bddgen && npx playwright test --project=chromium --workers=1` |
| Run by tag | `npx bddgen && npx playwright test --grep @login` |

`bddgen` generates the Playwright specs from the feature files and must run before `playwright test`. The npm scripts already do this.

## How It Works

1. `bddgen` reads the feature files, steps and fixtures and generates tests in `.features-gen/`.
2. Before any test runs, `global-setup.js` logs in once with valid credentials and saves the browser `sessionStorage` to `.auth/session.json`.
3. For each test, the `context` fixture in `fixtures.js` restores that saved session before the app loads, so tests start logged in without using the login form.
4. Scenarios tagged `@noauth` skip the restore and start logged out. The login feature carries this tag.
5. The step `Admin is logged in to LMS Portal` calls `loginPage.openLoggedIn()`, which opens the app and waits for the welcome text.

## Tags

| Tag | Meaning |
|---|---|
| `@noauth` | Start without a saved session (login and logout tests) |
| `@login` | Login feature scenarios |
| `@UIValidation` | UI and layout checks |
| `@FunctionalValidation` | Functional behaviour checks |

## Reports

Generate and open the Allure report after a run:

```bash
allure generate allure-results --clean -o allure-report
allure open allure-report
```

Playwright also writes an HTML report, and keeps traces and screenshots on failure.

## Logs

Winston writes logs to daily rotating files. Each step logs its action at info level, and errors are logged with details.

## Notes

- `.auth/`, `.env`, `allure-results/`, `allure-report/` and `.features-gen/` should be listed in `.gitignore`.
- `.auth/session.json` holds a live token, so never commit it.
- If tests fail with `Missing .auth/session.json`, the global setup did not run or the login failed.
- Each team member's scenarios should add `@noauth` only if they need a logged-out browser.
