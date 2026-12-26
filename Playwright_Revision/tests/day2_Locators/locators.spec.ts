// Locators: Playwright built in locators, also called a resilent locators.

/* 
1. Playwright Locators

What are Locators?
In Playwright, locators are used to find and interact with elements on a web page.

They are very important because:
• They automatically wait for elements to appear
• They retry actions if elements are not ready
• They help create stable and reliable tests

In simple terms, a locator tells Playwright which element to work with.

Built-in Locators:

Locator Method                       Use Case
page.getByRole()                     Find elements like button, checkbox, heading using roles
page.getByText()                     Find elements using visible text
page.getByLabel()                    Find form fields using label text
page.getByPlaceholder()              Find inputs using placeholder text
page.getByAltText()                  Find images using alt attribute
page.getByTitle()                    Find elements using title attribute
page.getByTestId()                   Find elements using custom test id

Locating Elements
1. Locate by Role
page.getByRole() finds elements based on how users see them (like button, checkbox, heading).

Example HTML:
<h3>Sign up</h3>
<label><input type="checkbox" /> Subscribe</label>
<button>Submit</button>

Example Test:
await expect(page.getByRole('heading', { name: 'Sign up' })).toBeVisible();
await page.getByRole('checkbox', { name: 'Subscribe' }).check();
await page.getByRole('button', { name: /submit/i }).click();

When to use:
• Best for buttons, checkboxes, links, headings, tables
• Preferred actionable elements for most the cases

2. Locate by Label
page.getByLabel() finds form fields using their label text.

Example HTML:
<label>Password <input type="password" /></label>

Example Test:
await page.getByLabel('Password').fill('secret');
When to use:
• When input fields have visible labels

3. Locate by Placeholder
page.getByPlaceholder() finds input fields using placeholder text.

Example HTML:
<input type="email" placeholder="name@example.com" />

Example Test:
await page.getByPlaceholder('name@example.com')
.fill('playwright@microsoft.com');

When to use:
• When input does not have a label
• But has a placeholder

4. Locate by Text
page.getByText() finds elements using visible text.

Example HTML:
<span>Welcome, John</span>

Example Test:
// Partial match
await expect(page.getByText('Welcome, John')).toBeVisible();

// Exact match
await expect(page.getByText('Welcome, John', { exact: true })).toBeVisible();

When to use:
• For non-interactive elements like div, span, paragraph
• For buttons/links, prefer getByRole()

5. Locate by Alt Text
page.getByAltText() finds images using the alt attribute.

Example HTML:
<img alt="playwright logo" src="logo.png" />

Example Test:
await page.getByAltText('playwright logo').click();

When to use:
• When working with images (img, area)

6. Locate by Title
page.getByTitle() finds elements using the title attribute.

Example HTML:
<span title="Issues count">25 issues</span>

Example Test:
await expect(page.getByTitle('Issues count')).toHaveText('25 issues');

When to use:
• When element has a meaningful title attribute

7. Locate by Test ID
page.getByTestId() finds elements using a custom attribute like data-testid.

Example HTML:
<button data-testid="directions">Directions</button>

Example Test:
await page.getByTestId('directions').click();

When to use:
• When other locators are not stable
• Useful for reliable automation

Note:
• Test IDs are not visible to users
• Prefer role or text locators when possible

Summary
• Start with getByRole() whenever possible
• Use getByLabel() for form fields
• Use getByText() for simple text validation
• Use getByTestId() only when needed
• Choose locators that make tests easy to read and stable
*/

// URL: for practice locators: https://sdetqa.vercel.app/pw-locators-demo-app

/* 
1. page.getByRole(): It is a Playwright locator method used to identify web elements based on their ARIA role
(e.g., button, textbox, link, checkbox) and accessible name.

Where can we use getByRole()?
Element	        Role	    Example
Button	        button	    page.getByRole('button', { name: 'Login' })
Link	        link	    page.getByRole('link', { name: 'Home' })
Textbox	        textbox	    page.getByRole('textbox', { name: 'Email' })
Checkbox	    checkbox	page.getByRole('checkbox', { name: 'Remember me' })
Radio button	radio	    page.getByRole('radio', { name: 'Male' })
Heading	        heading	    page.getByRole('heading', { name: 'Welcome' })
Image	        img	        page.getByRole('img', { name: 'Logo' })
List	        list	    page.getByRole('list')
List item	    listitem	page.getByRole('listitem')
Table	        table	    page.getByRole('table')
Row	            row	        page.getByRole('row')
Cell	        cell	    page.getByRole('cell')
Dialog	        dialog	    page.getByRole('dialog')
Navigation	    navigation	page.getByRole('navigation')
Main content	main	    page.getByRole('main')
Form	        form	    page.getByRole('form', { name: 'Login Form' })

*/

import {test, expect} from '@playwright/test'

test("Playwright locators -> page.getByRole()", async ({page})=> {
    await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app")
    // Change setting in .config.ts and disable firefox and webkit as of now.
    const projectLink = page.getByRole('link', {name:'Projects'})
    await expect(projectLink).toBeVisible()

    const signButton = page.getByRole('button', {name:'Sign In'})
    await expect(signButton).toBeVisible()
    await signButton.click()
})

/* 
Way to run it:
1. Via command: Open in integrated terminal -> npx playwright test locators.spec.ts --headed
2. Via run button option
3. Via Testing beaker icon- Click on it and Run test
*/


// 2. page.getByText(): It is a Playwright locator method used to locate web elements based on their visible text content.
/* 
Where can we use page.getByText()?: For non interactive elements.
Element	            Text Example	            Playwright Example
Button	            Login	                    page.getByText('Login')
Link	            Forgot Password	            page.getByText('Forgot Password')
Heading	            Welcome	                    page.getByText('Welcome')
Label	            Username	                page.getByText('Username')
Paragraph	        Registration successful	    page.getByText('Registration successful')
Error Message	    Invalid password	        page.getByText('Invalid password')
Success Message	    Order placed successfully	page.getByText('Order placed successfully')
Menu Item	        Settings	                page.getByText('Settings')
Tab	                Profile	                    page.getByText('Profile')
Notification	    New message received	    page.getByText('New message received')
*/

test("Playwright locators -> page.getByText()", async({page})=> {
    await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app")
    const welcomeText = page.getByText("Welcome, John! 👋") // Eaxct match / Exact string need to passed.
    // const welcomeText = page.getByText("Welcome, John! 👋", {exact:true}) // Eaxct match
    // const welcomeText = page.getByText("Welcome, John!", {exact:false})
    await expect(welcomeText).toBeVisible()
})

/* 
3. page.getByLabel()

Definition: Used to locate form elements based on their associated label text.

Element	          Label Example	        Example
Textbox	          Email	                page.getByLabel('Email')
Textbox	          Password	            page.getByLabel('Password')
Checkbox	      Remember me	        page.getByLabel('Remember me')
Radio Button	  Male	                page.getByLabel('Male')
Textarea	      Comments	            page.getByLabel('Comments')
Dropdown	      Country	            page.getByLabel('Country')
*/

test("Playwright locators -> page.getByLabel()", async({page})=> {
    await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app")
    const firstName = page.getByLabel('First Name')
    await expect(firstName).toBeVisible()
    await firstName.fill('Pankaj')
})

/* 
4. page.getByPlaceholder()

Definition: Used to locate input elements based on their placeholder text.

Element	         Placeholder Example	    Example
Textbox	         Enter username	            page.getByPlaceholder('Enter username')
Textbox	         Enter email	            page.getByPlaceholder('Enter email')
Password	     Enter password	            page.getByPlaceholder('Enter password')
Search Box	     Search here	            page.getByPlaceholder('Search here')
Textarea	     Enter comments	            page.getByPlaceholder('Enter comments')
*/

test("Playwright locators -> page.getByPlaceholder()", async({page})=> {
    await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app")
    const placeHolderText = page.getByPlaceholder('Search tests...')
    await expect(placeHolderText).toBeVisible()
    await placeHolderText.fill("Hello Pankaj how are you ?")
})

/* 
5. page.getByAltText()

Definition: Used to locate images or image-related elements based on their alternative text (alt attribute).

Element	       Alt Text Example	        Example
Image	       Company Logo      	    page.getByAltText('Company Logo')
Image	       Profile Picture	        page.getByAltText('Profile Picture')
Image	       Product Image	        page.getByAltText('Product Image')
Image	       Shopping Cart	        page.getByAltText('Shopping Cart')
*/

test("Playwright Locators-> page.getByAltText()", async({page})=> {
    await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app")
    //const playwrightLogo = page.getByAltText('Playwright logo')
    //await expect(playwrightLogo).toBeVisible()
    // We we dont have further action twrite live below code
    await expect(page.getByAltText('Playwright logo')).toBeVisible()

})

/* 
6. page.getByTitle()

Definition: Used to locate web elements based on their title attribute.

Element	        Title Example	    Example
Button	        Close	            page.getByTitle('Close')
Icon	        Help	            page.getByTitle('Help')
Image	        Company Logo	    page.getByTitle('Company Logo')
Link	        Open Dashboard	    page.getByTitle('Open Dashboard')
Icon	        Settings	        page.getByTitle('Settings')
*/

test("Playwright Locators-> page.getByTitle()", async({page})=> {
    await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app")
    const totalRuns = page.getByTitle('Passed')
    await expect(totalRuns).toBeVisible()
    await expect(totalRuns).toHaveText('3,204Passed')
    // await expect(totalRuns).toContainText('3,204') // for partial text
})


/*
7. page.getByTestId()

Definition: Used to locate web elements based on their data-testid attribute.

Element	        Test ID Example	       Example
Button	        login-btn	           page.getByTestId('login-btn')
Textbox	        email-input	           page.getByTestId('email-input')
Checkbox	    remember-checkbox	   page.getByTestId('remember-checkbox')
Link	        home-link	           page.getByTestId('home-link')
Container	    product-list	       page.getByTestId('product-list')
*/

test("Playwright Locators-> page.getByTestId()", async({page})=> {
    await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app")
    const totalRuns = page.getByTitle('Passed')
    await expect(totalRuns).toBeVisible()
    await expect(totalRuns).toHaveText('3,204Passed')
    // await expect(totalRuns).toContainText('3,204') // for partial text
})






/*
Important Interview Point:
Locator	Identifies Elements Using
getByRole()	ARIA role and accessible name
getByText()	Visible text
getByLabel()	Associated label
getByPlaceholder()	Placeholder attribute
getByAltText()	Alt attribute
getByTitle()	Title attribute
locator()	CSS selectors and XPath
getByTestId()	Test ID attribute
*/