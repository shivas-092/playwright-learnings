import  { test, expect } from '@playwright/test'

test ("valid login", async({page}) => {

  await page.goto ("https://automationexercise.com/signup")
  await page.getByPlaceholder('name').type("dersjyr" ,{delay:100})
  await page.locator("//input[@data-qa='signup-email']").type("dersj12@gmail.com",{delay:167})
  await page.locator ("button[data-qa='signup-button']").click()
  await page.locator("//input[@id='id_gender1']").click("Mr.")
  await page.locator('[name="password"]').type("test@123")
  // await page.evaluate(() => window.scrollBy(0, 700));
  await page.evaluate(() => window.scrollBy({ top: 700, behavior: 'smooth' }));
  await page.locator('#days').selectOption('9')
  await page.locator('#months').selectOption('6')
  await page.locator('#years').selectOption('2020')
  await page.getByRole('checkbox', { name: 'Sign up for our newsletter!' }).check()
  await page.getByRole('checkbox', { name: 'Receive special offers from our partners!' }).check()

  await page.locator('#first_name').type("anderson")
  await page.locator('#last_name').type("griffin")
  await page.locator('#company').type("launch")
  await page.locator('#address1').type("street no 1")
  await page.getByRole('combobox', { name: 'Country *' }).selectOption('India')
  await page.locator('[name="state"]').type('Telangana')
  await page.evaluate(() => window.scrollBy({ top: 300, behavior: 'smooth' }));
  await page.locator('[name="city"]').type('Hyderabad')
  await page.locator("#zipcode").type('500001')
  await page.locator('#mobile_number:visible').type('9978869698')
  await page.locator(':text-is("Create Account")').click()



await page.waitForTimeout(5000);




})