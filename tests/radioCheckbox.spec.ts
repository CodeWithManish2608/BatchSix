import{test}from '@playwright/test'
import{RadioCheckBox}from '../pages/RadioNCheckBox'
import{login}from '../pages/login'

test('Validation of radio and checkboxes', async({page})=>{

    const x = new login(page)
    await x.doLogin()

    const z = new  RadioCheckBox(page)
    await z.radio()
    await z.checkbox()
})