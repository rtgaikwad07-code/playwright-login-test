const {test, expect} = require('@playwright/test');

test.only("dropDown", async ({page}) =>
{
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/"); 
   await page.locator("#username").fill("rahulshettyacademy");
   await page.locator("#password").fill("Learning@830$3mK2");
   const dropDown =  page.locator("select.form-control");
   await dropDown.selectOption("consult");
   await page.locator(".radiotextsty").last().click();
   await expect(page.locator(".radiotextsty").last()).toBeChecked();
   await page.locator("#okayBtn").click();
   const checkbox =  page.locator("#terms");
   await checkbox.click();  
   await expect(checkbox).toBeChecked();
   await checkbox.uncheck();
   await expect(checkbox).not.toBeChecked();
    
}
);