import{animal}from '../trainingTs/inheritance'

class eat extends animal
{

    toast()
    {
        console.log("Dog can eat toast")        
    }
}

const x =  new eat()
x.dog()
x.toast()