// import {test,expect} from '@playwright/test';
// import {LoginPage} from '../pages/LoginPage';
import { test } from '../fixtures/common-fixture';
// import {expect} from '@playwright/test';


// test('login to orangeHRM', async({page})=>{
//     const loginPage = new LoginPage(page);
//     await loginPage.gotoOrangeHRM();
//     await loginPage.login('Admin','admin123');
//     await page.waitForTimeout(5000);
// })

test('login to orangeHRM using fixture', async({page,loginPage})=>{
    await loginPage.gotoOrangeHRM();
    await loginPage.login('Admin','admin123');
    await page.waitForTimeout(5000);
})

test.skip('login to orangeHRM using fixture and env file', async({page,loginPage})=>{
    console.log(process.env.BASE_URL);
    console.log(process.env.LOGIN_USERNAME);
    console.log(process.env.LOGIN_PASSWORD);
    // await loginPage.gotoOrangeHRM();
    // await loginPage.login('Admin','admin123');
    // await page.waitForTimeout(5000);
})


test('encrypt and decrypt using common utils', async ({ page, loginPage,commonUtils }) => {
    

    const decryptedUsername = commonUtils.decrypt(process.env.LOGIN_USERNAME);
    const decryptedPassword = commonUtils.decrypt(process.env.LOGIN_PASSWORD);
    await loginPage.gotoOrangeHRM();
    await loginPage.login(decryptedUsername, decryptedPassword);

    await page.waitForTimeout(5000);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});



// test.skip('login to orangeHRM with fixture', async({fixture1,fixture3})=>{
//     console.log(fixture1);
//     console.log(fixture3);
// })

// test.skip('login to orangeHRM with fixture2', async({fixture2})=>{
//     console.log(fixture2);

// })