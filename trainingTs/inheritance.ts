export class animal{

    dog()
    {
        console.log('dog Barks')
    }
}

class eat extends animal{
    food()
    {
        console.log('dog eating food')
    }
}

const e = new eat()
e.dog()
