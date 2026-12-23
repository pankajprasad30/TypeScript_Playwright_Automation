// naming convention is: e.g -> nameTest.spec.ts (A TypeScript file containing test specifications.)

import { test, expect} from "@playwright/test";
/* 
Understanding each part:

Keyword / Name	               Explanation
import	                       Used to import functionality from another module or package.
{ }	                           Named import syntax in TypeScript/JavaScript.
test	                       Used to define and execute test cases.
expect	                       Used to write assertions and verify expected results.
from	                       Specifies where the functionality is imported from.
@playwright/test	           Playwright's official test automation package.

import { test, expect } from '@playwright/test';

test('Verify Google page', async ({ page }) => { // Arrow function // Page is predifined fixture
    await page.goto('https://www.google.com');
    await expect(page).toHaveTitle(/Google/);
});

1. test() = Create a test case.
2. async = Allow asynchronous operations.
3. ({ page }) = Get the browser page.
4. await = Wait for the operation.
5. page.goto() = Open the website.
6. expect() = Verify the expected result.
*/

// 1. First way to create the test case (Writing code manually).
test("Verify title", async({page}) => {
    // Promise-> Use await
    await page.goto("https://demowebshop.tricentis.com/");
    await expect(page).toHaveTitle("Demo Web Shop");
})

// npx playwright test -> this will run all the  test cases inside the tests folder.
// npx playwright test ./tests/myTest.spec.ts -> provide path to run specific test cases.

// Note*-> By default it will run test cases in headless mode.
// By default test cases will run in three browser that's why it's showing 3 passed.

// npx playwright show-report-> to view reports

// npx playwright test ./tests/myTest.spec.ts --headed -> With this we will be able to see browser.


