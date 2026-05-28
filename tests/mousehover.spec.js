// import { test, expect } from '@playwright/test';

// test('Launch application', async ({ page }) => {
//   await page.goto('https://www.launchconsulting.com/contact');

//   await page.locator ("xpath=//*[@id='firstname-12301b7e-f7f0-432f-81f9-b5a36a1ba861']").fill("suresh")
//   // await page.locator ("xpath=//iframe[@id='hs-form-iframe-1']").fill("varma")
// });

// import { test, expect } from '@playwright/test';

// test('Launch application', async ({ page }) => {
//   await page.goto('https://www.launchconsulting.com/contact');

//   // Step 1: Get inside the iframe using frameLocator
//   const frame = page.frameLocator('#hs-form-iframe-1');

//   // Step 2: Now locate inputs INSIDE the iframe and fill them
//   await frame.locator("xpath=//*[@id='firstname-12301b7e-f7f0-432f-81f9-b5a36a1ba861']").fill("suresh");
//   // await frame.locator("xpath=//iframe[@id='hs-form-iframe-1']").fill("varma");
// });


import  { test, expect } from '@playwright/test'

test ("valid login", async({page}) => {

  await page.goto ('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  console.log(await page.viewportSize().height)
  console.log(await page.viewportSize().width)

  await page.getByPlaceholder("username").type("Admin",{delay:150})
  await page.getByPlaceholder("password").type("admin123",{delay:170})
  await page.locator("//button[@type='submit']").hover({force:true})
  await page.locator("//button[@type='submit']").click()
  await page.locator('img.oxd-userdropdown-img').click()
  await page.getByRole('menuitem', { name: 'Logout' }).click()
  //await page. waitForTimeout(7000)
  await expect(page). toHaveURL(/login/)

})