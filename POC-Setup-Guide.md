# Agentic AI Playwright MCP Demo
## Complete Setup Guide — From Zero to Running Tests

---

# Table of Contents

1. [What Is This POC?](#1-what-is-this-poc)
2. [Architecture Overview](#2-architecture-overview)
3. [Prerequisites — Install These First](#3-prerequisites--install-these-first)
4. [Step 1 — Clone or Create the Project](#step-1--clone-or-create-the-project)
5. [Step 2 — Install Node.js Dependencies](#step-2--install-nodejs-dependencies)
6. [Step 3 — Install Playwright Browsers](#step-3--install-playwright-browsers)
7. [Step 4 — Configure Environment Variables](#step-4--configure-environment-variables)
8. [Step 5 — Set Up MySQL Demo Database (Optional)](#step-5--set-up-mysql-demo-database-optional)
9. [Step 6 — Configure MCP Servers in VS Code](#step-6--configure-mcp-servers-in-vs-code)
10. [Step 7 — Install and Connect MCP Servers](#step-7--install-and-connect-mcp-servers)
11. [Step 8 — Verify the Project Works](#step-8--verify-the-project-works)
12. [Step 9 — Use Agentic AI (GitHub Copilot) to Generate Tests](#step-9--use-agentic-ai-github-copilot-to-generate-tests)
13. [Step 10 — Generate Manual Test Cases via Excel MCP](#step-10--generate-manual-test-cases-via-excel-mcp)
14. [Step 11 — Run All Tests and View Reports](#step-11--run-all-tests-and-view-reports)
15. [Step 12 — Push to GitHub](#step-12--push-to-github)
16. [Prompts Reference](#prompts-reference)
17. [Project Structure Reference](#project-structure-reference)
18. [Troubleshooting](#troubleshooting)

---

# 1. What Is This POC?

This project demonstrates **Agentic AI-driven test automation** using:

| Component | Role |
|---|---|
| **GitHub Copilot (Agent Mode)** | Acts as an AI agent that autonomously writes test scripts, reads databases, generates Excel reports, and explores browsers |
| **MCP Playwright** | Gives the AI agent live browser control — it can click, type, read page content interactively |
| **MCP Azure DevOps** | AI reads work items / user stories directly from Azure DevOps to understand what needs testing |
| **MCP MySQL** | AI queries your database to fetch real test data (customer IDs, order numbers, etc.) instead of using hard-coded values |
| **MCP Excel** | AI generates formatted Excel test case documents automatically from the analysis |
| **Playwright Test** | TypeScript test framework that runs the generated test scripts in Chrome, Firefox, and Safari |

### The Core Value Proposition

> Traditional: Human reads work item → Human writes test cases → Human writes automation script → Human finds test data.  
> **Agentic AI way: AI reads work item → AI generates Excel test cases → AI explores the browser → AI queries the DB → AI writes the complete test script — autonomously.**

---

# 2. Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                    VS Code + GitHub Copilot (Agent)                  │
│                                                                       │
│  ┌─────────────────┐  ┌──────────────────┐  ┌───────────────────┐   │
│  │  MCP Playwright  │  │ MCP Azure DevOps │  │    MCP MySQL      │   │
│  │  (Browser ctrl) │  │  (Work Items)    │  │  (Test Data)      │   │
│  └────────┬────────┘  └────────┬─────────┘  └────────┬──────────┘   │
│           │                    │                      │               │
│  ┌────────▼────────────────────▼──────────────────────▼──────────┐  │
│  │                    AI Agent Orchestration                       │  │
│  │  "Read work item → Explore browser → Query DB → Write tests"   │  │
│  └────────────────────────────┬───────────────────────────────────┘  │
│                               │                                       │
│  ┌────────────────────────────▼───────────────────────────────────┐  │
│  │                       MCP Excel                                 │  │
│  │    Generates formatted test case Excel sheets automatically     │  │
│  └────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                               │
                    ┌──────────▼──────────┐
                    │  Playwright Tests    │
                    │  (TypeScript specs)  │
                    │  Chrome/FF/Safari    │
                    └─────────────────────┘
```

---

# 3. Prerequisites — Install These First

Install all of the following before starting.

## 3.1 Node.js (v18 or higher)

Download from: https://nodejs.org/en/download

Verify installation:
```bash
node --version
# Should print v18.x.x or higher

npm --version
# Should print 9.x.x or higher
```

## 3.2 Visual Studio Code

Download from: https://code.visualstudio.com

## 3.3 GitHub Copilot Extension (with Agent Mode)

1. Open VS Code
2. Press `Ctrl+Shift+X` to open Extensions
3. Search for **GitHub Copilot**
4. Install both:
   - `GitHub Copilot`
   - `GitHub Copilot Chat`
5. Sign in with your GitHub account (requires a Copilot subscription)
6. In the Chat panel, switch to **Agent mode** (dropdown at the bottom of the chat input)

## 3.4 Azure CLI (for Azure DevOps MCP authentication)

Download from: https://learn.microsoft.com/en-us/cli/azure/install-azure-cli

Verify:
```bash
az --version
```

Login to Azure:
```bash
az login
```

## 3.5 MySQL (Optional — for DB-driven tests)

Download MySQL Community Server from: https://dev.mysql.com/downloads/mysql/

Or use Docker:
```bash
docker run -d --name mysql-demo -e MYSQL_ROOT_PASSWORD=rootpassword -e MYSQL_DATABASE=northwind -p 3306:3306 mysql:8.0
```

Then import the Northwind sample schema:
- Download: https://github.com/dalers/mywind (Northwind for MySQL)
- Import: `mysql -u root -p northwind < northwind.sql`

---

# Step 1 — Clone or Create the Project

## Option A: Clone from GitHub (recommended)
```bash
git clone https://github.com/YOUR_USERNAME/agentic-ai-playwright-mcp-demo.git
cd agentic-ai-playwright-mcp-demo
```

## Option B: Create from scratch
```bash
mkdir agentic-ai-playwright-mcp-demo
cd agentic-ai-playwright-mcp-demo
git init
```

Then open in VS Code:
```bash
code .
```

---

# Step 2 — Install Node.js Dependencies

Open the VS Code integrated terminal (`Ctrl+`` `) and run:

```bash
npm install
```

This installs:
- `@playwright/test` — The Playwright test runner
- `mysql2` — MySQL driver for DB-driven tests
- `dotenv` — Environment variable loader

**Expected output:**
```
added 150 packages in 15s
```

---

# Step 3 — Install Playwright Browsers

Playwright needs to download browser binaries (Chromium, Firefox, WebKit). Run:

```bash
npx playwright install
```

This downloads ~300MB of browsers. Only needs to be done once.

**Expected output:**
```
Downloading Chromium 130.0.6723.69 (playwright build v1140)...
Downloading Firefox 130.0 (playwright build v1465)...
Downloading WebKit 18.0 (playwright build v2051)...
```

To install only Chrome (faster for demo):
```bash
npx playwright install chromium
```

---

# Step 4 — Configure Environment Variables

Copy the example file:
```bash
# Windows (Command Prompt)
copy .env.example .env

# Windows (PowerShell)
Copy-Item .env.example .env

# macOS/Linux
cp .env.example .env
```

Open `.env` and fill in your values:

```env
# Application under test (SauceDemo — no changes needed, it's public)
BASE_URL=https://www.saucedemo.com
APP_USERNAME=standard_user
APP_PASSWORD=secret_sauce

# MySQL (only needed for SearchActiveOrders.spec.ts)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_mysql_password
DB_DATABASE=northwind
DB_PORT=3306

# Azure DevOps (only needed for MCP Azure DevOps)
AZURE_DEVOPS_ORG=your-organization-name
AZURE_TENANT_ID=your-tenant-id
```

> **IMPORTANT**: The `.env` file is listed in `.gitignore` and will NEVER be committed to GitHub. DO NOT remove it from `.gitignore`.

---

# Step 5 — Set Up MySQL Demo Database (Optional)

Skip this step if you only want to run the login tests (TC_P001, TC_N001).  
The `SearchActiveOrders.spec.ts` test has a built-in fallback to demo data if no DB is configured.

## 5.1 Create the Northwind database

```sql
CREATE DATABASE IF NOT EXISTS northwind;
USE northwind;
```

## 5.2 Create the sample tables

Run this in your MySQL client:

```sql
-- Sample Customers table
CREATE TABLE IF NOT EXISTS Customers (
    CustomerID   VARCHAR(10)  NOT NULL PRIMARY KEY,
    ContactName  VARCHAR(100) NOT NULL,
    City         VARCHAR(50),
    PostalCode   VARCHAR(20)
);

-- Sample Orders table
CREATE TABLE IF NOT EXISTS Orders (
    OrderID      INT          NOT NULL AUTO_INCREMENT PRIMARY KEY,
    CustomerID   VARCHAR(10)  NOT NULL,
    OrderDate    DATE         NOT NULL,
    OrderStatus  VARCHAR(20)  DEFAULT 'Active',
    FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID)
);

-- Insert demo data
INSERT INTO Customers VALUES
    ('CUST001', 'Alice Johnson', 'New York', '10001'),
    ('CUST002', 'Bob Williams', 'Los Angeles', '90001'),
    ('CUST003', 'Carol Brown', 'Chicago', '60601');

INSERT INTO Orders (CustomerID, OrderDate, OrderStatus) VALUES
    ('CUST001', '2026-03-20', 'Active'),
    ('CUST002', '2026-03-19', 'Active'),
    ('CUST003', '2026-03-18', 'Closed');
```

## 5.3 Verify the data

```sql
SELECT c.CustomerID, c.ContactName, c.City, c.PostalCode, o.OrderDate
FROM   Customers c
JOIN   Orders o ON o.CustomerID = c.CustomerID
ORDER  BY o.OrderDate DESC
LIMIT  1;
```

Expected output: Row for CUST001 — Alice Johnson, New York, 10001.

---

# Step 6 — Configure MCP Servers in VS Code

MCP (Model Context Protocol) servers extend GitHub Copilot Agent with new capabilities. The config lives in `.vscode/mcp.json`.

Open `.vscode/mcp.json` and replace the placeholder values:

```json
{
  "servers": {
    "playwright": {
      "command": "cmd",
      "args": ["/c", "npx", "@playwright/mcp@latest"],
      "type": "stdio"
    },
    "azure-devops": {
      "type": "stdio",
      "command": "npx",
      "args": [
        "-y", "@azure-devops/mcp@latest",
        "YOUR_ORG_NAME",
        "--authentication", "azcli",
        "--tenant", "YOUR_TENANT_ID"
      ]
    },
    "mysql": {
      "type": "stdio",
      "command": "node",
      "args": ["C:/path/to/mysql-mcp/dist/index.js"],
      "env": {
        "DB_HOST": "localhost",
        "DB_USER": "root",
        "DB_PASSWORD": "your_password",
        "DB_DATABASE": "northwind",
        "DB_PORT": "3306"
      }
    },
    "excel-mcp": {
      "type": "stdio",
      "command": "C:/path/to/excel-mcp.exe"
    }
  }
}
```

> Replace `YOUR_ORG_NAME`, `YOUR_TENANT_ID`, and the file paths with your actual values.

---

# Step 7 — Install and Connect MCP Servers

## 7.1 Playwright MCP

No installation required — it runs via `npx` automatically.

To verify:
```bash
npx @playwright/mcp@latest --help
```

## 7.2 Azure DevOps MCP

```bash
npx -y @azure-devops/mcp@latest --help
```

Make sure you're logged in to Azure CLI:
```bash
az login
az account show
```

## 7.3 MySQL MCP Server

Install the mssql/mysql MCP server globally:
```bash
# For MySQL:
npm install -g mysql-mcp

# Or if using the mssql package for SQL Server:
npm install -g mssql-mcp
```

Note the installation path — you'll need it for `.vscode/mcp.json`:
```bash
# Windows
where mysql-mcp

# macOS/Linux
which mysql-mcp
```

## 7.4 Excel MCP (VS Code Extension)

1. Open VS Code Extensions (`Ctrl+Shift+X`)
2. Search for **Excel MCP**
3. Install the extension by **sbroenne**
4. After installation, find the executable path:
   - Windows: `C:\Users\YOUR_USERNAME\.vscode\extensions\sbroenne.excel-mcp-X.X.X\bin\`
5. Copy that path into `.vscode/mcp.json`

## 7.5 Activate MCP Servers

1. Open GitHub Copilot Chat in VS Code
2. Switch to **Agent mode** (dropdown at bottom of chat)
3. Click the `+` (Tools) icon in the chat input
4. You should see options to enable: `playwright`, `azure-devops`, `mysql`, `excel-mcp`
5. Toggle all of them ON

---

# Step 8 — Verify the Project Works

Run each verification in the order below.

## 8.1 Verify TypeScript / Playwright setup

```bash
npx tsc --noEmit
```

Expected: No errors printed.

## 8.2 Run the happy path login test

```bash
npx playwright test tests/TC_P001_login_happy_path.spec.ts --project=chromium --reporter=list
```

Expected output:
```
  ✓  TC_P001 | SauceDemo Login — Happy Path › should redirect to Products page after valid login (2.3s)
  ✓  TC_P001 | SauceDemo Login — Happy Path › should display the Products page title after login (1.8s)
  ✓  TC_P001 | SauceDemo Login — Happy Path › should display the Swag Labs header logo after login (1.9s)
  ✓  TC_P001 | SauceDemo Login — Happy Path › should display the shopping cart icon after login (1.7s)
  ✓  TC_P001 | SauceDemo Login — Happy Path › should display at least one product on the inventory page (1.8s)

  5 passed (12.3s)
```

## 8.3 Run the negative login test

```bash
npx playwright test tests/TC_N001_login_empty_password.spec.ts --project=chromium --reporter=list
```

Expected: 4 passed.

## 8.4 Run the DB-driven orders test

```bash
npx playwright test tests/SearchActiveOrders.spec.ts --project=chromium --reporter=list
```

Expected (with fallback data if no DB):
```
[Test Data] Using CustomerID: DEMO-001 | Name: John
  ✓  SearchActiveOrders | DB-driven E2E Order Flow › should login, add item... (8.5s)
  1 passed (9.1s)
```

## 8.5 Run all tests

```bash
npm test
```

## 8.6 View the HTML report

```bash
npm run report
```

This opens a browser with a detailed, visual test report.

---

# Step 9 — Use Agentic AI (GitHub Copilot) to Generate Tests

This is the core capability of the POC. Here's how to use it.

## 9.1 Select Agent Mode

1. Open the Copilot Chat panel in VS Code (`Ctrl+Shift+I`)
2. Switch to **Agent** mode using the dropdown in the chat input bar

## 9.2 Connect to Azure DevOps and analyse a work item

Type this prompt in the chat:
```
Do the analysis of work item [WORK_ITEM_ID] from my Azure DevOps project 
and give me positive, negative, and edge case test scenarios
```

The AI will:
- Call the MCP Azure DevOps tool to fetch the work item
- Read the title, description, and acceptance criteria
- Generate a structured list of test scenarios

## 9.3 Generate the Excel test case document

Follow up with:
```
Create a new Excel file in the ManualTestCases folder with filename 
[WORK_ITEM_ID]_ManualTestCases.xlsx using the template in 
.vscode/Templates/ManualTestCasesTemplate.xlsx and populate it with 
all the test scenarios you just generated
```

The AI will:
- Call MCP Excel to open the template
- Create a new workbook with formatted table
- Populate all test cases with Steps and Expected Results
- Apply colour coding (green = positive, red = negative, yellow = edge)
- Save the file

## 9.4 Generate a Playwright test script from a prompt file

Create a file in `Prompts/` describing your test steps (see `Prompts/SearchActiveOrders` as an example), then ask:
```
Read the current prompt file and generate a robust Playwright TypeScript test script. 
Use MCP browser automation — show me each step interactively before writing the code.
```

The AI will:
- Read your prompt file
- Launch the MCP Playwright browser
- Navigate and explore the app step-by-step
- Discover real CSS selectors and element IDs
- Query the DB via MCP MySQL to get real test data
- Write a complete, runnable TypeScript spec file

## 9.5 Best prompts to try

```
# Explore browser interactively
"Open the SauceDemo login page in MCP browser and show me all the form element selectors"

# Generate test from scratch
"Write a Playwright test for the checkout flow on SauceDemo using standard_user credentials 
and a DB query to get the customer's postal code"

# Update test cases in Excel
"Read the test cases in ManualTestCases/[filename].xlsx and update the Steps column 
with detailed pre-conditions, test data, and numbered steps"

# Fix a failing test
"Run the SearchActiveOrders test, analyse why it's failing, and fix the issue"
```

---

# Step 10 — Generate Manual Test Cases via Excel MCP

The Excel MCP allows the AI to create, read, and format Excel test case documents.

## 10.1 Template structure

The template at `.vscode/Templates/ManualTestCasesTemplate.xlsx` has these columns:

| Column | Description |
|---|---|
| **TestCaseID** | Format: `UserStoryID_Type_UniqueNumber` e.g. `12345_P_001` |
| **Title** | Short descriptive title of what is being tested |
| **Steps** | Pre-conditions, Test Data, and numbered steps |
| **Expected Result** | PASS Criteria and FAIL Criteria in detail |
| **Type** | `Smoke` / `Regression` / `Edge` |

## 10.2 Naming convention

- Positive tests: `[WorkItemID]_P_001`, `_P_002`, etc.
- Negative tests: `[WorkItemID]_N_001`, `_N_002`, etc.
- Edge cases: `[WorkItemID]_E_001`, `_E_002`, etc.

## 10.3 Ask the AI to generate and update test cases

```
I have removed some invalid test cases from ManualTestCases/[filename].xlsx.
Read all remaining test cases and update the Steps column with detailed 
pre-conditions, test data (specific dates, user IDs, expected values), 
and numbered steps for each case.
```

---

# Step 11 — Run All Tests and View Reports

## Run all tests across all browsers
```bash
npm test
```

## Run only Chromium
```bash
npm run test:chromium
```

## Run in headed mode (browser window visible)
```bash
npm run test:headed
```

## Run a specific test file
```bash
npx playwright test tests/TC_P001_login_happy_path.spec.ts --project=chromium
```

## Run with verbose output
```bash
npx playwright test --reporter=list
```

## View the HTML report
```bash
npm run report
```

The HTML report shows:
- Pass/fail status for each test
- Screenshots on failure
- Step-by-step trace viewer (click a test → Traces tab)
- Execution time per test

---

# Step 12 — Push to GitHub

## 12.1 Verify nothing sensitive is being committed

Before your first push, always verify:
```bash
git status
```

Make sure `.env` is NOT listed (it should be ignored). The only files committed should be `.env.example` (with placeholder values).

```bash
# Double-check .gitignore is working
git check-ignore -v .env
# Expected: .gitignore:15:.env    .env
```

## 12.2 Create the GitHub repository

1. Go to https://github.com/new
2. Repository name: `agentic-ai-playwright-mcp-demo`
3. Set to **Public** (for LinkedIn sharing)
4. Do NOT initialise with README (you already have one)
5. Click **Create repository**

## 12.3 Push the code

```bash
git add .
git commit -m "feat: initial Agentic AI Playwright MCP demo"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/agentic-ai-playwright-mcp-demo.git
git push -u origin main
```

## 12.4 Create a README.md for GitHub

After reviewing the project structure, create a compelling `README.md` with:
- A GIF or screenshot of the AI writing tests
- Architecture diagram
- Quick start instructions
- Link to your LinkedIn post

---

# Prompts Reference

Prompt files live in the `Prompts/` folder. They are plain text instructions that GitHub Copilot Agent reads to understand the test scenario.

## Format

```
1. Navigate to [URL]
2. Enter [credentials], click [button]
3. Wait for [expected state]
4. Query the database to get [data] using these conditions:
   - Column1 = Value1
   - Column2 = Value2
   ORDER BY [column] DESC LIMIT 1
5. Use [data from DB] to fill in [form field]
6. Assert all of the following:
   a. URL matches [pattern]
   b. Heading reads [text]
   c. [section] is visible
```

## Tips for writing good prompts

- Be specific about URLs, button labels, and field names
- Include the exact SQL WHERE conditions — don't say "active records", say `WHERE OrderStatus = 'Active'`
- Specify ORDER BY to make "latest record" tests deterministic
- Include all assertions explicitly — don't say "verify the page loaded", say "assert URL contains X and heading reads Y"
- List the MCP connection source for DB: "connection details in .vscode/mcp.json"

---

# Project Structure Reference

```
agentic-ai-playwright-mcp-demo/
│
├── .vscode/
│   ├── mcp.json                          ← MCP server configuration (fill in your values)
│   └── Templates/
│       └── ManualTestCasesTemplate.xlsx  ← Excel template for AI-generated test cases
│
├── ManualTestCases/                      ← AI-generated test case Excel files go here
│   └── (generated by AI during POC)
│
├── Prompts/                              ← Plain text prompt files for test scenarios
│   └── SearchActiveOrders               ← Example: steps for DB-driven order search test
│
├── tests/                                ← Playwright TypeScript test specs
│   ├── TC_P001_login_happy_path.spec.ts  ← Happy path login (SauceDemo)
│   ├── TC_N001_login_empty_password.spec.ts ← Negative: empty password
│   └── SearchActiveOrders.spec.ts        ← DB-driven E2E order flow
│
├── .env.example                          ← Template for environment variables (safe to commit)
├── .env                                  ← Your actual credentials (NEVER commit this)
├── .gitignore                            ← Prevents secrets from being committed
├── package.json                          ← Node.js project config + npm scripts
├── playwright.config.ts                  ← Playwright test runner config
└── POC-Setup-Guide.md                   ← This document
```

---

# Troubleshooting

## "Cannot find module 'mysql2/promise'"
```bash
npm install mysql2
```

## "No tests found" in playwright
Make sure test files end in `.spec.ts`:
```bash
ls tests/
```

## MCP Playwright browser fails to launch
Close any existing Chrome windows, then retry. Or add `--headed` to check for errors.

## Azure DevOps MCP: "Authentication failed"
```bash
az login
az account set --subscription "your-subscription-name"
```

## Excel MCP not found
1. Find your VS Code extension path: `C:\Users\USERNAME\.vscode\extensions\`
2. Find the `sbroenne.excel-mcp-*` folder
3. Update the path in `.vscode/mcp.json`

## MySQL connection refused
```bash
# Check MySQL is running
# Windows:
Get-Service -Name MySQL*

# Start it:
Start-Service -Name MySQL80
```

## Tests run but browser is not visible
In `playwright.config.ts`, set:
```typescript
headless: false,
```

---

*Document generated as part of the Agentic AI Playwright MCP Demo POC.*  
*GitHub: https://github.com/YOUR_USERNAME/agentic-ai-playwright-mcp-demo*
