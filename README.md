# 🛒 Project 1 — E-Commerce UI Automation (Playwright + JS)

End-to-end UI automation for an e-commerce web app using **Playwright + JavaScript**, with **Page Object Model**.

## 🌐 App Under Test
[SauceDemo](https://www.saucedemo.com) — a free public e-commerce demo site built for automation practice.

## 🛠️ Tech Stack
- **Playwright** — browser automation + test runner
- **JavaScript (Node.js)** — language
- **Page Object Model** — design pattern
- **Playwright HTML Reporter** — built-in reporting with screenshots

## 📁 Structure
```
project1-ecommerce-playwright/
├── pages/
│   ├── LoginPage.js        # Login actions & locators
│   ├── InventoryPage.js    # Products page actions
│   └── CartPage.js         # Cart page actions
├── tests/
│   ├── login.spec.js       # 7 login test cases
│   ├── cart.spec.js        # 7 cart test cases
│   └── sorting.spec.js     # 6 sorting/inventory test cases
├── playwright.config.js
└── package.json
```

## ✅ Test Coverage — 20 Test Cases

| Module | Tests |
|--------|-------|
| Login | Valid login, wrong password, empty fields, locked user |
| Cart | Add/remove items, badge count, item name match, checkout nav |
| Sorting | A-Z, Z-A, price low-high, price high-low, product count |

## 🚀 How to Run

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers
npx playwright install chromium

# 3. Run all tests
npm test

# 4. View HTML report
npm run report
```

### Watch tests run in the browser
In `playwright.config.js`, change:
```js
headless: false
```

## 🔑 Test Credentials
| Username | Password |
|----------|----------|
| standard_user | secret_sauce |
| locked_out_user | secret_sauce |
