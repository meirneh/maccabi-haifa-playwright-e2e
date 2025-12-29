# Maccabi Haifa – E2E Automation (Task 2)

## 📌 Project Context

This repository contains the **automation implementation for Task 2** of the **Maccabi Haifa QA Home Assignment**.

- **Task 1 (Sanity Test)** and **Task 3 (QA Infrastructure Plan)** are documented separately in the main assignment document.
- This repository focuses **only on Task 2 – End-to-End (E2E) Automation**.

---

## 🎯 Purpose of This Project

The goal of this project is to demonstrate the ability to design and implement a **stable, clear, and maintainable E2E automated test**, covering a core business flow of the Maccabi Haifa digital ecosystem.

The automated test validates the following user journey on the **official Maccabi Haifa online store**:

1. Open the club website  
2. Navigate to the online store  
3. Select a product by name  
4. Add the product to the cart  
5. Navigate to the cart page  
6. Verify that the selected product appears in the cart  

Only **one complete E2E test** is implemented, as explicitly required by the assignment.

---

## 🛠 Technology Stack

- **Node.js**
- **Playwright**
- **JavaScript**
- **Page Object Model (POM)** design pattern

---

## 📁 Project Structure

```
project-root/
│
├── pages/                 # Page Objects (POM)
│   ├── BasePage.js
│   ├── HomeClubPage.js
│   ├── StoreCollectionPage.js
│   ├── ProductDetailPage.js
│   └── StoreCartPage.js
│
├── tests/
│   └── add-to-cart.test.spec.js   # Single E2E test (Task 2)
│
├── utils/
│   └── test-data.js       # Centralized test data (no hardcoded values)
│
├── package.json
├── playwright.config.js
└── README.md
```

---

## ✅ Prerequisites

This project is intended to be simple to run, even for users without automation experience.

Make sure you have installed:

- **Node.js** (version 18 or higher recommended)
- **npm** (comes with Node.js)

To verify installation:

```bash
node -v
npm -v
```

---

## 📦 Installation (Step by Step)

1. Clone the repository or download the project  
2. Open a terminal in the project root directory  
3. Install project dependencies:

```bash
npm install
```

4. Install Playwright browsers:

```bash
npx playwright install
```

---

## ▶️ Running the Automated Test

To execute the E2E test:

```bash
npx playwright test
```

To run the test with a visible browser window:

```bash
npx playwright test --headed
```

---

## 🧪 What the Test Verifies

The automated test validates that:

- The store is accessible
- A specific product can be selected by name
- The product can be added to the cart
- The cart page displays the selected product

The test:
- does **not** rely on `pause`
- uses explicit waits
- avoids hardcoded values inside the test
- focuses on stability rather than visual validation

---

## 🧱 Design Decisions

- **Page Object Model (POM)** is used for readability and maintainability
- Common actions and waits are centralized in `BasePage`
- Test data is separated into a dedicated `utils` file
- The test is intentionally minimal, as required by the assignment

---

## 📌 Notes & Assumptions

- The test runs against a **live environment**
- No checkout or payment flows are included
- Only the core business flow is covered
- This repository represents **Task 2 only**

---

## ✅ Assignment Compliance

This implementation fulfills the requirements of **Task 2 – End-to-End Automation**:
- One complete E2E test
- Clear project structure
- Explanation of tool choice
- Ready to run locally and in CI
