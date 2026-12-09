class user {
    name: string = 'John'
    age: number = 35
    displayName()
    {
        console.log(this.name)
    }
    displayAge()
    {
        console.log(this.age)
    }
}

const a = new user()
a.displayName()
a.displayAge()