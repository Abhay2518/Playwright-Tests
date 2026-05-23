/*

Tags are labels you add to tests so you can:
- run specific tests
- group tests
- filter tests

*/

// we need to mention tag in testcase name 

// while running the file ==> npx playwright test day3tags.spec.ts --grep "@smoke"  --project=chromium  

import {test,expect} from '@playwright/test'

test ('testcase1',{tag:'@smoke'}, async({page})=>{
   console.log("Testcase 1")
});


test ('testcase2',{tag:'@sanity'}, async({page})=>{
   console.log("Testcase 2")
});


test ('testcase3', {tag:'@smoke'} ,async({page})=>{
   console.log("Testcase 3")
});


test ('testcase4',{tag:'@sanity'}, async({page})=>{
   console.log("Testcase 4")
});

