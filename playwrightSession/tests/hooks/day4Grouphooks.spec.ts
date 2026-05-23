
// Group hook ==> we implement this when we want to execute hooks for particular group 

import {test,expect} from '@playwright/test'

test.describe('group1', () => {

  test('group-1- TC 1', async ({ page }) => {
  console.log("group-1- TC 1");
  });

  test('group-1- TC 2', async ({ page }) => {
  console.log("group-1- TC 2");

  });

});


test.describe('group2', () => {


    
test.beforeAll(async()=>
{
    console.log("**************Global before all: Executing****************")
})

test.afterAll(async()=>
{
    console.log("**************Global after all: Executing****************")
})

test.beforeEach(async()=>
{
    console.log("**************Global before Each: Executing ****************")
})

test.afterEach(async()=>
{
    console.log("**************Global After Each: Executing ****************")
})


  test('group-2- TC 1', async ({ page }) => {
  console.log("group-2- TC 1");
  });

  test('group-2- TC 2', async ({ page }) => {
  console.log("group-2- TC 2");

  });

});


