import{Page}from '@playwright/test'

export class table{
    constructor(private page:Page){}

    async getSarahSalary()
    {
        const AdvanceElements = this.page.getByTestId('nav-advanced-elements')
        await AdvanceElements.click()

        const rows = this.page.locator('#static-table tbody tr')//5 all
        const sarahrow = rows.filter({ hasText: 'Sarah Johnson' }) //2nd number
        const salary = await sarahrow.locator('td').nth(3).innerText()

        console.log('Sarah Salary is ', salary)


    }
    async getSumOfSalary()
    {
        let totalSalary = 0;
        const AdvanceElements = this.page.getByTestId('nav-advanced-elements')
        await AdvanceElements.click()

        const rows = this.page.locator('#static-table tbody tr')
        
        const rowsCount = await rows.count()

        for(let i=0; i<rowsCount; i++)
        {
            const row = rows.nth(i)
            const SalaryText =  await row.locator('td').nth(3).innerText()

            const cleanSalary = SalaryText.replace('$', '').split(',').join('')
            const SalaryNumber = Number(cleanSalary)
            totalSalary += SalaryNumber;
            
        }

         console.log('Total Salary:', totalSalary); // Outputs: 395000
         return totalSalary;

    }
}