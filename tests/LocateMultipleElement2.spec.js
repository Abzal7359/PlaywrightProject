import {test,expect} from '@playwright/test';


test("mulitple elemnts", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.fill('#user-name','standard_user');
    await page.fill('#password','secret_sauce');
    await page.click('#login-button');

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
    // below we can print all items

    const items = await page.$$('.inventory_item_name ');
    console.log('Total no. of products:',items.length);
    
    for (const item of items) {
        const itemName = await item.textContent();
        console.log(itemName);
    }


    // second method to print all items
    const items2= await page.locator('.inventory_item_name ');
    const count = await items2.count();
    console.log('Total no. of products2:',count);
    for (let i=0;i<count;i++){
        const itemname=await items2.nth(i).textContent();
        console.log(itemname);

    }

})