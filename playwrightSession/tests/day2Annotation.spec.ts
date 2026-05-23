// Annotation are the set of keywords and default methods that we are going to use to run TC in playwright

// test==>  test is method to define independent test case
// test.describe()==> In Playwright, test.describe() is used to group multiple tests together
// test.only()==>   It help to run particular test
// test.skip()==> to skip particular TC
// test.fixme()==> 
// test.slow()==>
// test.fail()==> 


// test.skip ()

import {test, expect} from '@playwright/test'

test.skip('TC 1',async({page:any})=>
{
  console.log("==> we are running only TC 1 using test. only annotation ")
});


test('TC 2',async({page:any})=>
{
  console.log(" implementing TC 2 ")
});

test('TC 3',async({page:any})=>
{
  console.log(" implementing TC 3 ")
});

 

// test.fixme() → “This test is broken (fix later)”

test.fixme('broken test', async ({ page }) => {
  // skipped because it's broken
});



// test.fail() → “This test is expected to fail”    // this work as vice versa if tc passed then it show failed 

test.fail('expected to fail test', async ({ page }) => {
  expect(1).toBe(1); // fails, but marked as expected
});



// test.slow()==> In Playwright, test.slow() is used to mark a test as slow so Playwright gives it more time to run ==> It increases timeout (3x) for that test

// gives extra time if needed ✅ (If element found it will execute even in 5 sec as well)

test('slow test example', async ({ page }) => {
  test.slow(); //  normal tc execution time in palywright is 30 sec not it will be 90 sec due to test.slow
  await page.goto('https://playwright.dev/');
  await page.waitForTimeout(5000) // this is pause of 5 second
});



