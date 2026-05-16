const {test, expect} = require('@playwright/test');

// test('first playwright test', async ({browser})=>
// {
// const context = await browser.newContext();
// const page = await context.newPage();
// await page.goto("https://www.roboshadow.com");
// }
// );

// test ('page invoke', async ({page})=>
// {
// await page.goto("https://portal.roboshadow.com/login");
// console.log(await page.title());
// await expect(page).toHaveTitle("Login - RoboShadow Portal");
// await page.locator('button[data-provider-id="password"]').click();
// await page.locator('#input-22').fill('rajg@ecstech.in');
// await page.locator('#input-26').fill('Ecstech@123');
// await page.locator('#buttonSignIn').click();
// }
// );

test ("practise", async ({page}) =>
{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await page.locator("#username").fill("rahulshettyacademy");
await page.locator("#password").fill("Learning@830$3mK2");
await page.locator("#signInBtn").click();
//console.log(await page.locator("[style*='display: block']").textContent());
//await expect(page.locator("[style*='display: block']")).toContainText('Incorrect');
const apple = await page.locator("text=iphone X").textContent();
console.log(apple);
const oneplus = await page.locator(".card-title").allInnerTexts();
console.log(oneplus);

}
);

// test.only('assertion demo', async ({page}) =>
// {
// await page.goto("https://www.google.com");
// // get title - assertion
// console.log("Page title is " + await page.title());
// await expect(page).toHaveTitle("Google");
// }
// );

