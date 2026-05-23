
import {test, expect} from '@playwright/test'

test('Assertion',async({page})=>{

    await page.goto("https://www.google.com")

    // locate the element
    const element= page.locator('#element-id')

    // common webelent validation ::::::::::::;


    // check if element is visible 
    await expect(element).toBeVisible();

    // check if element is enables
    await expect(element).toBeEnabled();

    // check if the checkbox is checked already

    await expect(element).toBeChecked();

    // check if the element is hidden/disappeared

    await expect(element).toBeHidden();

    // ================ element specific validation===============

    // A. Button=============================================
    // locate button element

    const button= page.locator('#button')
    /*
    - check the label of button
    - double click on button
    - click on the button
    - right click on button
    - mover hover the button
    - scroll till the button id displayed 
    - force click on the button
    
    */

     //1.  extract the label of button 
     const buttonLabelText= await button.textContent()   // if label is added as a text value 
     const buttonLabelValue= await button.getAttribute('value')  // if label is added as an attribute value

     // check the label of button 

     await expect(button).toHaveValue('Log In');  // validating the label added as a text value
     await expect(button).toHaveAttribute('Value');  // if label is added as an attribute
     await expect(button).toHaveAttribute('Value','Log In'); // validating the attribute and its value are present

     //2. click on button 

     await button.click()   // left click
     await button.dblclick()  // double click
     await button.click({button:'right'});  // right click, in this we need to pass right click as a paramter


     //3. Mouse hover the button 

     await button.hover();

     //4. scroll till the button

     await button.scrollIntoViewIfNeeded();

     //5. force click on button

     await button.click({force:true});



    // B. Textbox============================================

    // locate the element

    const textbox= page.locator('//input[@id="textbox"]')


   // - clear existing text
    await textbox.clear();

  // - verify placeholder of textbox
   const placeholder= textbox.getAttribute("placeholder")
   await expect(textbox).toHaveAttribute('placeholder','Enter Name')

  // - type into the textbox

  await textbox.fill("Abhay")

  // - press key like function key in the text box

  await textbox.press('Control+A')  // select all text
  await textbox.press('Backspace')  // delete all selected text

  // - verify value is entered in text box

  await expect(textbox).toHaveValue('Abhay')


  // C. Dropdown element validation=====================
   
  await page.goto("https://practice.expandtesting.com/dropdown#google_vignette")

  const dropdown= page.locator('//select[@id="country"]')
   
  // select by option
  
  dropdown.selectOption({label:'option-text'})

  // select by value
  dropdown.selectOption({value:'attribute-value'})

  // select by index
  dropdown.selectOption({index:0})

  // deselect the value from dropdown
    dropdown.selectOption({label:'option-text'})    // use same method again


  // verify dd is multiselect

  let isMultiSelect= await dropdown.getAttribute('multiple')!==null;

  // Select multiple values from dropdown 

  await dropdown.selectOption([{ label: 'India' },{ value: 'us' }])


  // verify selected option from the dd

  const selectOption= await dropdown.inputValue();  // this will give selected value 
  await expect(dropdown).toHaveValue('India')

  // to verify total options available in dd

  const optionscount= await dropdown.locator('option').count();
  await expect(optionscount).toBe(5);

  // verify text of all dd options 
  const optiontext = await dropdown.locator('option').allTextContents();
  await expect(optiontext).toEqual(['India', 'US'])


  // E. Checkbox element validation ===============================

  // Check check bpx is displayed 
  const checkbox= await page.locator('#checkbox')

  // check the check box 
  await checkbox.check()

  // uncheck the checkbox

  await checkbox.uncheck()

  // verify if checked 
  const isChecked = await page.locator('#subscribe').isChecked()
  console.log(isChecked)  // T/F

  // “If checkbox is NOT selected → then select it”

  if (!(await checkbox.isChecked())){
    checkbox.check();
  }

  // F. Radio button element=====================================

  const radiobutton= page.locator('#locator')

  // select radiobutton 
  await radiobutton.check()

  // G. Element is image =====================================

  const image= await page.locator('#image')

  // verify image is displayed 
  await expect (image).toBeVisible();

  // verify image is valid based on source path 
  let imagesource= await image.getAttribute('src')   // it will give src value 
  await expect(imagesource).toBe('expected-src-path')

  // verify image size 

  const imagesize= await image.boundingBox(); // this give width and height

  const width= imagesize?.width;
  const height= imagesize?.height;

  // verify image position 

  const imageposition= await image.boundingBox(); // this give width and height

  const x= imageposition?.x;
  const y= imageposition?.y;
    

  // H. Hyperlink element Validation ===============================================================================

  // method 1 to verify link
  const link= page.locator('#a')
  await expect(link).toHaveAttribute('href','expected-url')

  // method 2 to verify link 
  await link.click()
  await expect(page).toHaveURL('expected-link-url')

  // I. text element validation 

  const text= page.locator('#textelement')
  await expect(text).toBe('expected text value')


  // J. upload element validation ============================================

  const upload= page.locator('#uploadfile')
  // upload the file 

  await upload.setInputFiles('path of file')


  // K. Alert element ======================

  page.once('dialog', async dialog=>{     // page.once means it accept one alert and page.on means accept all alert which come 
    
    // copy msg from alert

    console.log(dialog.message())

    // click on ok button in alert

    dialog.accept()

    // click on cancel button in the alert

    dialog.dismiss()

    // enter text in alert box 

    dialog.accept('text to enter')
  })


  // L. frame element validation -==================================

  // option 1 - locate the frame where we need to perform action
  const frame1= page.frameLocator('//iframe[@id="frame1"]')

  // Locate frame element 
  const frameElement = frame1.locator('#frame-element')    // it directly find element in the frame 
  frameElement.click();

  
  

})