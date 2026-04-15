import { test } from '../fixtures/common-fixture';
import {expect} from '@playwright/test';
import addEmployeeData from '../data/add-employee.json';

test('add employee to pim', async({page,loginPage,commonUtils,pimPage})=>{
    const decryptedUsername = commonUtils.decrypt(process.env.LOGIN_USERNAME);
    const decryptedPassword = commonUtils.decrypt(process.env.LOGIN_PASSWORD);
    await loginPage.gotoOrangeHRM();
    await loginPage.login(decryptedUsername, decryptedPassword);
    await pimPage.gotoPimPage();
    await pimPage.addEmployee();
    await pimPage.fillEmployeeDetails(addEmployeeData.firstName,addEmployeeData.lastName);
    await expect(pimPage.employeeName).toHaveText(`${addEmployeeData.firstName} ${addEmployeeData.lastName}`,{ timeout: 30000 });
})