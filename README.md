# Playwright MCP GitHub Project

A Playwright testing project for automating web testing with MCP GitHub integration.

## Installation

```bash
npm install
```

## Running Tests

Run all tests:
```bash
npm test
```

Run tests in UI mode:
```bash
npm run test:ui
```

Run tests in headed mode (visible browser):
```bash
npm run test:headed
```

Debug tests:
```bash
npm run test:debug
```

## Code Generation

Generate test code by recording interactions:
```bash
npm run codegen
```

## Project Structure

- `tests/` - Test files (*.spec.ts)
- `playwright.config.ts` - Playwright configuration
- `package.json` - Dependencies and scripts

## Configuration

The `playwright.config.ts` file includes:
- Multiple browser support (Chromium, Firefox, WebKit)
- Parallel test execution
- HTML reporting
- Trace recording for debugging
- Web server integration

## Documentation

For more information, visit [Playwright Documentation](https://playwright.dev)
