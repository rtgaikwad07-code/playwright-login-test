const {test, expect} = require('@playwright/test');

// test("test",  async ({page}) =>
// {
// await page.goto("https://roboshadow.com");
// });

// test("oneplus", async ({page})=>
// {
// await page.goto("https://gmail.com");
// }
// );

// test.only('assrt', async ({page})=>{
// await page.goto("https://www.google.com/");
// console.log(await page.title());
// await expect(page).toHaveTitle("Google");
// });
      

// test("loginPage", async ({page})=>{
// await page.goto("https://rahulshettyacademy.com/loginpagePractise");
// await page.locator("#username").fill("rahulshettyacademy");
// await page.locator("#password").fill("Learning@830$3mK");
// await page.locator("[id=signInBtn]").click();
// console.log(await page.locator("[style*='display: block']").textContent()); 
// });

test("loginPage", async ({page})=>{
await page.goto("https://rahulshettyacademy.com/loginpagePractise");
await page.locator("#username").fill("rahulshettyacademy");
await page.locator("#password").fill("Learning@830$3mK2");
await page.locator("[id=signInBtn]").click(); 
await page.locator(".card-title a").nth(0).textContent();
const text = await page.locator(".card-title a").allTextContents();
console.log(text);
});