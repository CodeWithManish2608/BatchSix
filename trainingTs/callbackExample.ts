//function A and there is function B now function B uses as function A as an argument then function A is callback function




function informMe(x: string) //function A
{
    console.log('Your order has been placed successfully '+ x)
}

function orderFood(cb: ()=> void) //function B
{
    
    console.log('Ordering Food ')
    cb();
   
}
orderFood(()=>informMe('abc'))