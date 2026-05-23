/*
Assignment 3

1. Enter URL and Launch the application (https://demoqa.com/alerts)
2. Locate Alert buttons to trigger the alerts
3. Click on the information alert and copy the alert message and then select OK button
4. Click on the Confirmation alert, copy the alert message, and select the Cancel button.
5. Click on the prompt alert. Copy the alert message. Enter text. Then Select OK button.
*/


import {test, expect} from '@playwright/test'

test('Handling Alerts', async({page})=>{
    
    // 1. Enter URL and Launch the application (https://demoqa.com/alerts)

    await page.goto("https://demoqa.com/alerts")

    // 2. Locate Alert buttons to trigger the alerts

    const informationalAlert =  page.locator('button#alertButton')
    const confirmationAlert= page.locator('button#confirmButton')
    const PromptAlert= page.locator('button#promtButton')
    

    // 3. Click on the information alert and copy the alert message and then select OK button

    page.once('dialog',async dialog =>{

        // print the msg on alert
        console.log("Info alert msg: ",dialog.message())

        // accept the alert

        await dialog.accept();
    })

    // trigger the info alert

    await informationalAlert.click();

    // wait for 2 second

    await page.waitForTimeout(2000)
    
    // 4. Click on the Confirmation alert, copy the alert message, and select the Cancel button.
    
    page.once('dialog',async dialog =>{

        // print the msg on alert
        console.log("Info confirmation alert msg: ",dialog.message())

        // dismiss the alert

        await dialog.dismiss();
    })
    // trigger the confirmation alert

    await confirmationAlert.click()
    
    // wait for 2 second

    await page.waitForTimeout(2000)

    // 5. Click on the prompt alert. Copy the alert message. Enter text. Then Select OK button.

    page.once('dialog',async dialog =>{

        // print the msg on alert
        console.log("prompt alert msg: ",dialog.message())
        
        await page.waitForTimeout(2000)

        // Enter the text and accept

        await dialog.accept("playwright");
    })
     // trigger the prompt alert

    await PromptAlert.click()
    
    // wait for 2 second

    await page.waitForTimeout(2000)
    



})