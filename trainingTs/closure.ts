function counter() //outer function
{
    let count=0
    console.log(count)
    return function(){ //inner function
        count++
        console.log(count)
    }
}

const x = counter()
x()
x()
x()