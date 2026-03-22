# Project User Manual
## Agentic AI Playwright MCP Demo

Version: 1.0  
Date: 2026-03-22

## 1. Purpose
This manual helps team members run, understand, and reuse the Agentic AI Playwright MCP Demo without needing deep setup knowledge.

This project demonstrates how GitHub Copilot in Agent mode can:
- read requirements from a work item,
- explore a web app using browser automation,
- fetch dynamic data from a database,
- generate manual test cases in Excel,
- create and execute Playwright test scripts.

## 2. Intended Audience
Use this manual if you are:
- QA engineers,
- SDETs,
- developers validating end-to-end scenarios,
- demo owners showcasing AI-assisted testing.

## 3. What You Get in This Project
- Ready-to-run Playwright tests in `tests/`
- Prompt-driven workflow in `Prompts/`
- Manual test case output folder `ManualTestCases/`
- Setup reference files: `README.md` and `POC-Setup-Guide.md`

## 4. System Requirements
Install the following before first use:
- Node.js 18+
- npm 9+
- Visual Studio Code
- GitHub Copilot + GitHub Copilot Chat extensions
- Playwright browser binaries (`npx playwright install`)

Optional but recommended:
- Azure CLI for Azure DevOps MCP authentication
- MySQL for DB-driven test data
- Excel MCP extension for Excel-based test case generation

## 5. Quick Start (10 Minutes)
### 5.1 Open project and install packages
```bash
git clone https://github.com/YOUR_USERNAME/agentic-ai-playwright-mcp-demo.git
cd agentic-ai-playwright-mcp-demo
npm install
npx playwright install chromium
```

### 5.2 Configure environment
Create `.env` from template and update values if needed.

PowerShell:
```powershell
Copy-Item .env.example .env
```

Minimum values for SauceDemo tests:
```env
BASE_URL=https://www.saucedemo.com
APP_USERNAME=standard_user
APP_PASSWORD=secret_sauce
```

### 5.3 Run smoke tests
```bash
npx playwright test tests/TC_P001_login_happy_path.spec.ts --project=chromium --reporter=list
npx playwright test tests/TC_N001_login_empty_password.spec.ts --project=chromium --reporter=list
```

## 6. Common Usage Flows
### Flow A: Run existing tests
```bash
npm test
npm run report
```
Use `npm run report` to open the Playwright HTML report.

### Flow B: Generate automation from prompt
1. Add or update a prompt file under `Prompts/`.
2. Open Copilot Chat in Agent mode.
3. Ask Copilot to read the prompt and generate a Playwright TypeScript test.
4. Save output into `tests/` and run with Playwright.

### Flow C: Generate manual test cases in Excel
1. Keep template file at `.vscode/Templates/ManualTestCasesTemplate.xlsx`.
2. Ask Copilot Agent to create a workbook in `ManualTestCases/`.
3. Review generated cases and update wording where required.

## 7. MCP Tools and Their Role
- Playwright MCP: browser discovery and selector validation
- Azure DevOps MCP: work item and acceptance criteria retrieval
- MySQL MCP: runtime data query for realistic test inputs
- Excel MCP: structured manual test case generation

## 8. Recommended Folder Conventions
- Keep all generated specs in `tests/`
- Keep all natural-language prompt files in `Prompts/`
- Keep generated Excel artifacts in `ManualTestCases/`
- Keep secrets only in `.env` (never commit)

## 9. Run Commands Reference
Run all tests:
```bash
npm test
```

Run only Chromium:
```bash
npm run test:chromium
```

Run headed mode:
```bash
npm run test:headed
```

Run one spec file:
```bash
npx playwright test tests/SearchActiveOrders.spec.ts --project=chromium --reporter=list
```

## 10. Troubleshooting
### Issue: `pandoc` not found
This project does not require pandoc for test execution. It is only needed for markdown-to-doc conversion workflows.

### Issue: Playwright browsers missing
```bash
npx playwright install
```

### Issue: MySQL test data not loading
- Confirm DB server is reachable.
- Validate `.env` DB keys: host, user, password, database, port.
- If DB is unavailable, use fallback demo data path in the test.

### Issue: Azure DevOps MCP auth failed
```bash
az login
az account show
```
Then re-check org and tenant in `.vscode/mcp.json`.

### Issue: Excel MCP not detected
- Confirm extension is installed.
- Confirm executable path in `.vscode/mcp.json` is valid.

## 11. Security and Compliance
- Never commit `.env`.
- Use `.env.example` for placeholders only.
- Avoid hardcoding credentials in test files.
- Remove personal tokens before sharing screenshots or reports.

## 12. Onboarding Checklist
Use this checklist for new team members:
- Clone project
- Install dependencies
- Install Playwright browsers
- Create `.env`
- Run two login tests
- Run full suite and open HTML report
- Verify Copilot Agent mode and MCP tool visibility

## 13. FAQ
Q: Can I run this without MySQL?
A: Yes. Login tests run without DB. The DB-driven flow can use fallback data.

Q: Can I run this without Azure DevOps MCP?
A: Yes. Existing specs run independently. Azure DevOps MCP is needed for work-item-driven generation.

Q: Which file should I read first?
A: Start with this manual, then see `README.md` for overview and `POC-Setup-Guide.md` for full technical setup.

## 14. Support Notes
When raising issues, include:
- OS and Node version
- command used
- test file name
- terminal error output
- whether MCP tools were enabled in Agent mode

---
This manual is intended for practical team use and quick onboarding.