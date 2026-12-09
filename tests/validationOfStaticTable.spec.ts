import {test}from '@playwright/test'
import{login}from '../pages/login'
import{table}from '../pages/staticTable'


test('Validation Static Table', async({page})=>{

    const a =new login(page)
    await a.doLogin()

    const x = new table(page)
    await x.getSarahSalary()
    await x.getSumOfSalary()
})