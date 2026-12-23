// 3. Third way via extension (Playwright Test for VSCode).
/* 
Steps to Generate Test Cases Using Playwright VS Code Extension:
1. Open the Playwright project in VS Code.
2. Click the Beaker (Testing) icon on the left-hand side.
3. Expand the Playwright section.
4. Click Record New.
5. Select the browser.
6. Perform the required actions on the application.
7. Playwright automatically generates the test script.
8. Save the test case with the .spec.ts extension.
*/

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Register' }).click();
  await page.getByRole('heading', { name: 'Register' }).click();
  await page.getByText('Your Personal Details').click();
  await expect(page.locator('h1')).toContainText('Register');
});