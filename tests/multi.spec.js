import { test, expect } from "@playwright/test";
import { after, afterEach } from "node:test";
test.skip ("multitabs", async({page})=>{

await page.goto("https://the-internet.herokuapp.com/redirector")

await page.getByRole('link', { name: 'here' }).click()

await page.getByRole('link', { name: '200' }).click()

await page.locator('a:has-text("here")').click()

await page.pause(3000)



})


test("multi", async ({ page, context }) => {
  await page.goto("https://www.launchconsulting.com/");

  
  const fbPromise = context.waitForEvent('page');

  
  await page.locator("//section[@class='footer-section-2']//a[2]//div[1]//*[name()='svg']").click();

  
  const newpage = await fbPromise;
  await newpage.waitForLoadState();

  
  await newpage.getByLabel('Email address or phone number', { exact: true }).type("test@gmail.com",{delay:45});

  await newpage.waitForTimeout(3000);
});



