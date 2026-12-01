# LambdaTest eCommerce Playground: Playwright Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-E2E%20Testing-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Page%20Object%20Model-3178C6?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-%3E%3D%2018-339933?logo=node.js&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-25%20passed-brightgreen)

A QA automation project for the [LambdaTest eCommerce Playground](https://ecommerce-playground.lambdatest.io/). It covers manual test-case design in Excel and 25 automated end-to-end tests, built with **Playwright** and **TypeScript** using the **Page Object Model**.

**Last execution:** 25 / 25 tests passed (Chromium).

---

## Table of Contents

- [Overview](#overview)
- [Tools Used](#tools-used)
- [Prerequisites](#prerequisites)
- [Setup](#setup)
- [How to Run the Tests](#how-to-run-the-tests)
- [Excel Test Cases and Results](#excel-test-cases-and-results)
- [Test Coverage](#test-coverage)
- [Project Structure](#project-structure)
- [Design Notes](#design-notes)

---

## Overview

The project has two parts:

1. **Test design:** 25 test cases written in Excel (10 positive, 10 negative, 5 boundary value analysis), each with preconditions, steps, test data and expected results.
2. **Test automation:** all 25 test cases automated with Playwright, organised with the Page Object Model, fixtures and JSON test data. Execution results are written back into the Excel file automatically.

## Tools Used

| Item | Details |
|---|---|
| Automation tool | **Playwright** (`@playwright/test`) with **TypeScript** |
| Design pattern | **Page Object Model (POM)** + custom **fixtures** + **data-driven** test data (JSON) |
| Website under test | [LambdaTest eCommerce Playground](https://ecommerce-playground.lambdatest.io/) |
| Test runner / reports | Playwright Test: list + HTML + JSON reporters |
| Excel reporting | `utils/update-excel.js` (uses the `exceljs` package) |
| CI | GitHub Actions (`.github/workflows/playwright.yml`) |

## Prerequisites

- **Node.js 18 or newer** (check with `node -v`)
- **npm** (comes with Node.js)
- **Git** (only needed to clone the repository)
- An **internet connection** (the tests run against the live website)
- **Microsoft Excel** or any spreadsheet program to open the `.xlsx` files

## Setup

```bash
git clone <repository-url>
cd <repository-folder>
npm install
npx playwright install          # downloads Chromium, Firefox and WebKit
```

## How to Run the Tests

| Command | What it does |
|---|---|
| `npm test` | Runs all 25 tests in **Chromium** (default) |
| `npm run test:all-browsers` | Runs all tests in Chromium, Firefox and WebKit |
| `npm run test:headed` | Runs with a visible browser window |
| `npm run test:ui` | Opens Playwright UI mode (step through tests) |
| `npm run test:debug` | Runs in debug mode with the Playwright Inspector |
| `npm run codegen` | Opens the Playwright test generator on the website |
| `npm run report` | Opens the HTML report of the last run |
| `npm run update-excel` | Writes the last run's results into the Excel file |
| `npm run typecheck` | Type-checks all TypeScript files |

**Other useful commands**

```bash
npx playwright test tests/auth/login.spec.ts      # run one file
npx playwright test -g "TC_01_Login_Valid"         # run one test by title
npx playwright test --workers=1                    # disable parallelism
npx playwright test --reporter=dot                 # choose a reporter
```

**Test a different site** by setting `BASE_URL`:

```bash
# macOS / Linux
BASE_URL=https://other-site.example npm test

# Windows PowerShell
$env:BASE_URL="https://other-site.example"; npm test
```

## Excel Test Cases and Results

| File | Purpose |
|---|---|
| `test-cases/Test_Cases.xlsx` | The 25 designed test cases (10 Positive, 10 Negative, 5 BVA). *Actual Result* and *Status* are left blank. |
| `test-cases/Test_Cases_Executed.xlsx` | The same test cases with **Actual Result, Status (Pass/Fail) and Remarks** filled in from a real run. The `Summary` sheet counts results automatically. |

To regenerate the executed file after a new run, use `npm run update-excel`. It reads `reports/results.json` and writes `Test_Cases_Executed.xlsx`. **Close the Excel file first**, otherwise it cannot be saved.

**Typical workflow**

```bash
npm test               # 1. execute all automated tests
npm run update-excel   # 2. fill the Excel file with the results
npm run report         # 3. (optional) view the HTML report
```

## Test Coverage

25 tests, all automated. Every test title starts with its Test Case ID (for example `TC_01_Login_Valid: ...`); this is how results are matched to the Excel rows.

| Type | ID | Scenario |
|---|---|---|
| Positive | TC_01_Login_Valid | Login with valid credentials |
| Positive | TC_02_Register_ValidUser | Register a new account with valid data |
| Positive | TC_03_Logout_Success | Logout from a logged-in session |
| Positive | TC_04_Search_ValidProduct | Search for an existing product |
| Positive | TC_05_Home_PageLoads | Home page loads with search box and My account menu |
| Positive | TC_06_Login_ForgotPasswordLink | Forgotten Password link opens the reset page |
| Positive | TC_07_Cart_AddProduct | Add a product to the shopping cart |
| Positive | TC_08_Product_DetailsPage | Product details page shows product information |
| Positive | TC_09_Contact_PageLoads | Contact Us page shows the enquiry form |
| Positive | TC_10_Account_EditInfoPage | Open "Edit your account information" after login |
| Negative | TC_11_Login_InvalidPassword | Login with a wrong password |
| Negative | TC_12_Login_UnregisteredEmail | Login with an unregistered e-mail |
| Negative | TC_13_Login_EmptyFields | Login with empty e-mail and password |
| Negative | TC_14_Register_EmptyForm | Submit the empty registration form |
| Negative | TC_15_Register_NoPrivacyPolicy | Register without accepting the Privacy Policy |
| Negative | TC_16_Register_EmptyLastName | Register with an empty Last Name |
| Negative | TC_17_Register_DuplicateEmail | Register with an already registered e-mail |
| Negative | TC_18_Register_InvalidEmailFormat | Register with an invalid e-mail format |
| Negative | TC_19_Search_NoResults | Search for a product that does not exist |
| Negative | TC_20_Account_AccessWithoutLogin | Open My Account without logging in |
| BVA | TC_21_BVA_Password_5Chars | Password with 5 characters (min - 1) is rejected |
| BVA | TC_22_BVA_Password_6Chars | Password with 6 characters (min) is accepted |
| BVA | TC_23_BVA_Password_41Chars | Password with 41 characters (max + 1) is rejected |
| BVA | TC_24_BVA_FirstName_33Chars | First Name with 33 characters (max + 1) is rejected |
| BVA | TC_25_BVA_FirstName_32Chars | First Name with 32 characters (max) is accepted |

**Boundaries used:** Password **6-40** characters and First Name **1-32** characters, as enforced by the website.

## Project Structure

```
.
├── config/
│   └── env.config.ts          Base URL, timeouts, retries, workers, page routes
├── fixtures/
│   └── base.fixture.ts        Custom `test` object: page-object fixtures, registered test user, result recorder
├── pages/                     Page Object Model: locators + page actions (no assertions)
│   ├── BasePage.ts
│   ├── HomePage.ts  LoginPage.ts  RegisterPage.ts  AccountPage.ts
│   ├── SearchResultsPage.ts  ProductPage.ts  CartPage.ts
│   └── ContactPage.ts  ForgottenPasswordPage.ts
├── test-data/                 Test data kept separate from test logic (JSON)
│   └── users.json  products.json  messages.json  bva-cases.json
├── tests/                     Test scripts (specs)
│   ├── auth/      login.spec.ts, register.spec.ts, register-bva.spec.ts
│   ├── catalog/   search.spec.ts, product-cart.spec.ts
│   └── account/   site-pages.spec.ts
├── utils/
│   ├── data-generator.ts      Unique e-mails, valid user data, strings of exact length
│   ├── url-helper.ts          URL patterns that accept both "/" and "%2F" in route parameters
│   └── update-excel.js        Copies execution results into the Excel file
├── reports/                   Generated by a run: html/, results.json, test-output/
├── test-cases/
│   ├── Test_Cases.xlsx             Designed test cases
│   └── Test_Cases_Executed.xlsx    Test cases with execution results
├── .github/workflows/playwright.yml   CI pipeline (GitHub Actions)
├── playwright.config.ts       Playwright configuration
├── tsconfig.json              TypeScript settings
└── package.json               Dependencies and npm scripts
```

| Folder | Purpose |
|---|---|
| `config` | Settings that change between environments, kept out of the tests |
| `fixtures` | Creates page objects for each test and registers one test user per worker |
| `pages` | One class per page: locators and reusable actions (Page Object Model) |
| `test-data` | Inputs and expected messages in JSON (data-driven approach) |
| `tests` | The test scripts, grouped by feature |
| `utils` | Helper functions and the Excel update script |
| `reports` | Everything produced by a run (HTML report, JSON results, failure screenshots/traces) |
| `test-cases` | The Excel test-case documents |

## Design Notes

- **Independent tests:** each test gets a fresh browser context, so tests can run in parallel.
- **Test account:** login-related tests need a valid account. The `registeredUser` fixture registers one new account per worker through the real registration form (unique e-mail every run). Because the target is a public demo site, every run creates a few throw-away accounts there.
- **Auto-waiting and assertions:** web-first assertions (`expect(...).toBeVisible()`, `toHaveURL`, ...).
- **Retries:** a failed test is retried once (`retries: 1`); a test that only passes on retry is noted in Remarks.
- **Data-driven BVA:** `register-bva.spec.ts` generates one test per entry in `test-data/bva-cases.json`.
- **Continuous integration:** the GitHub Actions workflow installs dependencies and runs `npm test` on every push and pull request.
- **Public demo site:** its content can change. If a test fails, open `npm run report` to see the screenshot and error before concluding it is an application defect.