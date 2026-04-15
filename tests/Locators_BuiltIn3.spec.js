import {test,expect} from '@playwright/test';

test("locators built in 3", async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.locator("#login-button").click();
    //Assertion
    await expect(page).toHaveURL(/inventory.html/);

    await expect(page.getByText('Products')).toBeVisible();

    await page.getByAltText('Sauce Labs Backpack').click();
    
    
    
})

test("locators built in 4", async({page})=>{
    await page.goto("https://practice.expandtesting.com/login");
    await page.getByLabel('Username').fill('practice');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('You logged into a secure area!')).toBeVisible();
    await page.getByRole('link', { name: 'Home' }).click();
    
    
})