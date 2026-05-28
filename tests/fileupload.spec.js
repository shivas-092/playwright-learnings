import { expect, test } from '@playwright/test';

test('verify file upload', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/upload');
 
    await page.locator('#file-upload').setInputFiles("./images/image2.jpg");
    await page.locator('#file-submit:visible').click()
    expect(page.locator('h3')).toHaveText("File Uploaded!")
})