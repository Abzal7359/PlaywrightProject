exports.PimPage = 
class PimPage{
    constructor(page){
        this.page = page;
        this.pimLink = page.getByRole('link', { name: 'PIM' })
        this.addButton = page.getByRole('button', { name: 'Add' })
        this.firstNameInput = page.getByRole('textbox', { name: 'First Name' })
        this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' })
        this.saveButton = page.getByRole('button', { name: 'Save' })
        this.employeeName = page.locator(".orangehrm-edit-employee-name")
    }
    async gotoPimPage(){
        await this.pimLink.click();
    }
    async addEmployee(){
        await this.addButton.click();
    }
    async fillEmployeeDetails(firstName,lastName){
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.saveButton.click();
    }
}   