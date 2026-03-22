# Quick User Manual
## Agentic AI Playwright MCP Demo

## What this project does
This project shows how AI can assist in test automation by combining:
- Playwright test execution,
- prompt-based test generation,
- optional DB-backed test data,
- optional Excel test case generation.

## First-time setup
1. Open the project in VS Code.
2. Install dependencies:
```bash
npm install
npx playwright install chromium
```
3. Create `.env` from `.env.example`.
4. Run sanity tests:
```bash
npx playwright test tests/TC_P001_login_happy_path.spec.ts --project=chromium
npx playwright test tests/TC_N001_login_empty_password.spec.ts --project=chromium
```

## Daily usage
- Run all tests: `npm test`
- Open report: `npm run report`
- Run one test: `npx playwright test tests/SearchActiveOrders.spec.ts --project=chromium --reporter=list`

## Using Copilot Agent
1. Open Copilot Chat in Agent mode.
2. Ask it to read a prompt file from `Prompts/`.
3. Ask it to generate a Playwright spec in `tests/`.
4. Execute the generated spec and review report.

## Where to find things
- Test scripts: `tests/`
- Prompt files: `Prompts/`
- Generated manual test cases: `ManualTestCases/`
- Full setup docs: `POC-Setup-Guide.md`

## If something fails
- Reinstall browsers: `npx playwright install`
- Check `.env` values
- Confirm MCP tools are enabled in Copilot Agent mode
- Re-run with list reporter for readable output

## Security reminders
- Do not commit `.env`
- Keep secrets out of screenshots and logs
- Share `.env.example`, not real credentials