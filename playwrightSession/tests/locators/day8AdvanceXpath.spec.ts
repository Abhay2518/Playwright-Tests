// Parent → Child
/*
<div class="form">
  <input type="text" name="username">
</div>
*/

import {test, expect} from '@playwright/test'

test ('x path', async({page})=>{

    await page.locator("//div[@class='form']/input")
    // //div[@class='form']/input
    // meaning Select input inside div with class='form'

    /*
    Child → Parent
    ✅ HTML
    <div class="form">
    <input type="email" id="email">
    </div>
    */
       await page.locator("//input[@id='email']/parent::div")

/* 7. Following Sibling
       ✅ HTML
<label>Username</label>
<input type="text" name="user">
✅ XPath
//label[text()='Username']/following-sibling::input

👉 Meaning: Find input next to "Username" label
*/ 

/*
8. Preceding Sibling
✅ HTML
<label>Password</label>
<input type="password" id="pass">
✅ XPath
//input[@id='pass']/preceding-sibling::label

👉 Meaning:
Find label before password input
*/

/*
9. Indexing
✅ HTML
<input type="text">
<input type="text">
<input type="text">
✅ XPath
(//input[@type='text'])[2]

👉 Meaning:
Select 2nd textbox

*/

/*
🔥 10. Last Element
✅ HTML
<button>Save</button>
<button>Cancel</button>
<button>Submit</button>
✅ XPath
(//button)[last()]

👉 Meaning:
Select last button → Submit

*/

/*
14. Normalize Space
✅ HTML
<button>   Login   </button>
✅ XPath
//button[normalize-space()='Login']

👉 Meaning:
Ignores extra spaces
*/



});