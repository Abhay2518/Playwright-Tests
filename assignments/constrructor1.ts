/*
Create a class Car:

property: brand
constructor to set it
print brand*/


class Car {
    brand: string;

    constructor(inputBrand: string) {
        this.brand = inputBrand;
    }
}

let c = new Car("Hyundai");
console.log(c.brand);


/*Create a class Book:

properties: title, price
set both using constructor
print both*/


class Book{
    title:string;
    price:number
    
    constructor(name:string,amount:number){

        this.title=name
        this.price=amount
    }
}

let b= new Book("ABC",500)
console.log(b.title)
console.log(b.price)


/*
Create class User:

property: name
method print() → print name using this 
*/

class User{
    name:string

    print(inputname:string){
        this.name=inputname
        console.log("Name of user is: ",this.name)
    }
}

const us= new User()
us.print("Abhay")


/*
Create class Mobile:

property: model
method to print model using this
*/

class Mobile{
    model:string

    printModel(modelname:string){
        this.model=modelname
        console.log("Name of model is: ",this.model)
    }
}

const md= new Mobile()
md.printModel("iOS")



/*
Create class Employee:

property: id
constructor to set id
method printName(name)
*/

class Employee{
    id:number

    constructor(inputid:number){
        this.id=inputid
    }

    printName(name:string){
        console.log("user iD is: ",this.id)
        console.log("Name of user is: ",name)
    }
}

const e1= new Employee(123)
e1.printName("Aniket")



/*

❓ Q7

Why use constructor?

👉 ✅ Answer:
To initialize values when object is created

❓ Q8

What is this?

👉 ✅ Answer:
It refers to current object

❓ Q9

Why use this?

👉 ✅ Answer:
To access object properties inside class

*/