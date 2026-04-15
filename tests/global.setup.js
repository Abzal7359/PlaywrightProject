import { test   } from '../fixtures/common-fixture';
import {expect} from '@playwright/test';

test('gloabl setup for auth login', async ({page,loginPage,commonUtils})=>{
    test.setTimeout(60000);
    await page.goto('https://candidates-intqa.phenompro.com/');
    await page.getByPlaceholder('Enter your email').fill('hrmautomationone@phenom.com');
    await page.locator("//button[@type='submit']").click();
    await page.getByPlaceholder('Enter your password').fill('QAAuto@123');
    await page.locator("//button[@type='submit']").click();
    await page.waitForTimeout(10000);
    await expect(page.getByRole('textbox', { name: 'Search Existing Tenants' })).toBeVisible({ timeout: 30000 });
    await expect(page).toHaveURL(/tenants/);
    // await expect(page).toHaveURL(/tenants/);
    
    await page.context().storageState({
        path: './playwright/.auth/.auth.json'
    });
})