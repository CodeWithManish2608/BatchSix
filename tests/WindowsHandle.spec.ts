import{testCase}from '../fixtures/auth'
import{windows}from '../pages/windows'


testCase('Validation of Winodows', async({auth})=>{


    await auth.locator('#nav-advanced-elements').click()
    const x = new windows(auth)
    
    await x.OpenNewWindow(auth.context())
    await x.dragtodrop()
    await x.OpenNewTab(auth.context())
    await x.MultiWindow(auth.context())


})