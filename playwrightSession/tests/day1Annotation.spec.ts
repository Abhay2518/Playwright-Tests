// Annotation are the set of keywords and default methods that we are going to use to run TC in playwright

// test==>  test is method to define independent test case
// test.describe()==> In Playwright, test.describe() is used to group multiple tests together
// test.only()==>   It help to run particular test
// test.skip()==>
// test.fixme()==> 
// test.slow()==>
// test.fail()==> 


// 1. test

import {test, expect} from '@playwright/test'
test('name of testcase', async({page:any})=>
{
  // test steps and assertion
});


// 2. test.describe()


test.describe('group1', () => {

  test('group-1- TC 1', async ({ page }) => {
  console.log("group-1- TC 1");
  });

  test('group-1- TC 2', async ({ page }) => {
  console.log("group-1- TC 2");

  });

});


test.describe('group2', () => {

  test('group-2- TC 1', async ({ page }) => {
  console.log("group-2- TC 1");
  });

  test('group-2- TC 2', async ({ page }) => {
  console.log("group-2- TC 2");

  });

});

/*

// 3. test.only()

test.only ('run only this testcase', async({page})=>
{
    console.log("Running only specific test case")
});

*/

