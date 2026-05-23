// 1. named function without parameter and return type

function greet():void                          // this function not returning any value so we return datatype as a void
{
  console.log("Hello Abhay")
}
greet()


// named function with parameter and without return type


function greetperson(name:string):void
{
  console.log(`Hi ${name}`)
}
greetperson("Abhay")

//  named function with parameter and WITH return type

function add (a:number,b:number)
{
    console.log(a+b)
}
add(5,5)

//  named function without parameter and WITH return type  ==> we didnt pass anything but returning something

function getcurrentdate():Date
{
   return new Date();
}
console.log(getcurrentdate())

// Function with optional parameter => function which take some paramater and some parameter are optional 

function optionalparamater (name:string, age?:number)
{
  console.log(`My name is ${name} and i am ${age} year old`)
  
}

optionalparamater("Sam")   // it is allowing one parameter without error bcz second parameter is optional 


// function with default parameter 

function defaultparameter (empname:string, empSal:number, location="pune")
{
  console.log(`name of the employee is:  ${empname}`) 
  console.log(`Sal of the employee is:  ${empSal}` )
  console.log(`location of the employee is:  ${location}` )

  
}

defaultparameter("John",45000) // when we call this it will print location as well bcz we passed it as default parameter



// Function with rest parameter==> function which take unlimited input parameter as an array 

function sumOfNumbers(...numbers:number[]):void
{
   let sum:number=0

   for (let n of numbers )
   {
    sum=sum+n
   }
   console.log("sum of numbers is: ",sum)
}
sumOfNumbers(1,2,3)
sumOfNumbers(5,5,5,5)

