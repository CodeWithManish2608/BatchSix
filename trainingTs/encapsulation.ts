class BankAccount{
    private balance = 1000

    getBalance()
    {
       return this.balance
    }
}

const ac = new BankAccount()
console.log(ac.getBalance())