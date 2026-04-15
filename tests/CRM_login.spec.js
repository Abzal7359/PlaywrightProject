import { test } from '../fixtures/common-fixture';
import {expect} from '@playwright/test';

test('login to CRM', async ({page,loginPage,commonUtils})=>{
    test.setTimeout(60000);
    await page.goto('https://candidates-intqa.phenompro.com/');
    await expect(page.getByRole('textbox', { name: 'Search Existing Tenants' })).toBeVisible({ timeout: 30000 });
    await page.getByRole('textbox', { name: 'Search Existing Tenants' }).fill('HRM Automation Internal');
    await page.locator("//div[contains(text(),'HRM Automation Internal')]").click();
    await expect(page).toHaveTitle(/Jobs List/);
    await page.waitForTimeout(5000);
})