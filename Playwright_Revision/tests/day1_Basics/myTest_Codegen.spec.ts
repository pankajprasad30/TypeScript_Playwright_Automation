// 2. Second way via codegen.

// npx playwright codegen https://demowebshop.tricentis.com/ -> Comamnd for codegen.
/* 
Steps to Generate Test Cases Using Playwright Codegen
1. Open VS Code terminal.
2. Navigate to your Playwright project folder.
3. Execute the command: npx playwright codegen https://www.google.com
4. Browser and Playwright Inspector will open automatically.
5. Perform browser actions (click, enter text, navigate, etc.).
6. Playwright automatically generates the corresponding automation code.
7. Copy the generated code into a .spec.ts file inside the tests folder.
8. Execute the test using: npx playwright test.
*/

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await expect(page.getByRole('link', { name: 'Tricentis Demo Web Shop' })).toBeVisible();
  await expect(page.locator('body')).toContainText('Welcome to our store');
});

// npx playwright test ./tests/myTest_Codegen.spec.ts --headed
// npx playwright show-report