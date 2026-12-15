class CoffeeMachine{

    private boilwater()
    {
        console.log("Water is boiling...")
    }
    private coffeePowder()
    {
        console.log("Addig coffee Powder")
        
    }

      makeCoffee()
    {
        this.boilwater()
        this.coffeePowder()
        console.log("coffee is ready")
    }
}
const x = new CoffeeMachine()
x.makeCoffee()

export{}