import{testCase}from '../fixtures/auth'
import{iframe}from '../pages/IframeSection'

testCase('Validation of iframe', async ({auth})=>{
    
    await auth.getByRole('link', { name: 'Advanced Elements' }).click()
    const x = new iframe(auth)
    await x.iframe()
    await x.nestedIframe()

})