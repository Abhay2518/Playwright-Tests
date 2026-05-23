// webelement==> element displayed in the UI
// locator==> it is default method provided by playwright to identify location of webelement 

// there are 9 locator method in playwright 


/*

| Role       | HTML Element                        | Attributes used for Name             |
| ---------- | ----------------------------------- | ------------------------------------ |
| `textbox`  | `<input type="text">`, `<textarea>` | `label`, `aria-label`, `placeholder` |
| `button`   | `<button>`                          | inner text, `value`, `aria-label`    |
| `link`     | `<a>`                               | inner text                           |
| `combobox` | `<select>`                          | `label`, `aria-label`                |
| `checkbox` | `<input type="checkbox">`           | `label`, `aria-label`                |
| `radio`    | `<input type="radio">`              | `label`, `aria-label`                |
| `switch`   | custom element                      | `aria-label`, text                   |
| `heading`  | `<h1>`–`<h6>`                       | inner text                           |
| `list`     | `<ul>`, `<ol>`                      | usually no name needed               |
 
*/

// syntax==>  const element= page.locatormethod("locator-value")

import { test } from "@playwright/test"

test ('Build In locators',async({page})=>{

/*✅ 1. textbox (input field)

HTML:

<input type="text" aria-label="Username">

Playwright:
*/

await page.getByRole('textbox', { name: 'Username' }).fill('John');


/*✅ 2. button

HTML:

<button>Login</button>

Playwright:
*/

await page.getByRole('button', { name: 'Login' }).click();

/*✅ 3. link

HTML:

<a href="/home">Go to Home</a>

Playwright:
*/
await page.getByRole('link', { name: 'Go to Home' }).click();

/*✅ 4. combobox (dropdown)

HTML:

<select>
  <option>India</option>
  <option>USA</option>
</select>

Playwright:
*/

await page.getByRole('combobox').selectOption('India');

/*👉 If label exists:

<label>Country</label>
<select>...</select>
*/

await page.getByRole('combobox', { name: 'Country' }).selectOption('India');

/*
✅ 5. checkbox

HTML:

<label>
  <input type="checkbox"> Accept Terms
</label>

Playwright:
*/

await page.getByRole('checkbox', { name: 'Accept Terms' }).check();

/*✅ 6. radio

HTML:

<label>
  <input type="radio" name="gender"> Male
</label>

Playwright:
*/

await page.getByRole('radio', { name: 'Male' }).check();

/*✅ 7. switch (toggle)

HTML:

<button role="switch" aria-checked="false">Dark Mode</button>

Playwright:
*/

await page.getByRole('switch', { name: 'Dark Mode' }).click();

/*✅ 8. heading

HTML:

<h1>Dashboard</h1>

Playwright:
*/

await page.getByRole('heading', { name: 'Dashboard' }).isVisible();

/*✅ 9. list

HTML:

<ul>
  <li>Item 1</li>
  <li>Item 2</li>
</ul>

Playwright:
*/

await page.getByRole('list').isVisible();

// 👉 For items:

await page.getByRole('listitem').nth(0).click();
    


// B)
// getByLabel()==> getByLabel() finds form fields using their label text, It works when an input is connected to a label visible to the user


/*
1. Label wrapping input

<label>Username
  <input type="text">
</label>

*/
await page.getByLabel('Username').fill('John');
/*
2. Label with for attribute
<label for="user">Username</label>
<input id="user" type="text">
*/
await page.getByLabel('Username').fill('John');


// C)
// getByPlaceholder()==> It is the text shown inside input before typing  (any element)

// HTML: <input type="text" placeholder="Enter your name">

await page.getByPlaceholder('Enter your name').fill('John');


// D)
// getByText() finds elements using the visible text on the page (any element)

// HTML: <button>Login</button>

await page.getByText('Login').click();

// E) 
// getByAltText() finds elements using the alt attribute (💡 Mainly used for images (<img>))

// HTML: <img src="logo.png" alt="Company Logo">
await page.getByAltText('Company Logo');

// F
// getByTitle() finds elements using the title attribute


// HTML: <button title="Submit Form">Submit</button>
await page.getByTitle('Submit Form');

// G
// getByTestId() finds elements using a custom test attribute

// HTML: <button data-testid="login-btn">Login</button>
await page.getByTestId('login-btn').click();



})

