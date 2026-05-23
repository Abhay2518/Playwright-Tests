/*
Assignment -4 

1. Enter URL and Launch the application (https://demoqa.com/frames)
2. Locate Main window element
Locate the frame and store in the variable
3. Locate Frame Element
4. Copy and Print text from frame element
5. Copy and Print text from main window element
*/

import {test,expect} from '@playwright/test'

test('Frame-Handling', async({page})=>{
    
    // 1. Enter URL and Launch the application (https://demoqa.com/frames)
    await page.goto("https://demoqa.com/frames")

    // 2. Locate Main window element

    const mainwindowElement= page.locator("//h1[text()='Frames']")
    await expect(mainwindowElement).toBeVisible()

    // Locate the frame and store in the variable
     
    const iframe1= page.frameLocator("iframe#frame1")      // we need to use frame locator

    // 3. Locate Frame Element

    const frameElement= iframe1.locator('h1#sampleHeading')    // use the variable of located frame while interacting with element within frames

    // 4. Copy and Print text from frame element

    console.log("Inner frame text is: ",await frameElement.textContent())

    // 5. Copy and Print text from main window element

    console.log("Main page text is: ",await mainwindowElement.textContent());













})