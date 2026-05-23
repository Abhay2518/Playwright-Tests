// function==> It is block of code or collection of statements to complete a specific task
// Types of function
// 1. named function
// 2. Anonymous function
// 3. Arrow function 


// named function ex1

function launchBrowser(browsername:string,url:string)
{
    console.log(`Launching ${browsername} browser`)
    console.log(`Launching ${url} url`)

}
launchBrowser("chrome","www.google.com")

// named function ex2 

function add (a:number,b:number):number
{
    let c=a+b;
    return c;
}
console.log(add(5,10));


//  Arrow function ==> function without any function name we use variable to store this function

// syntax

/*
let functioname = (parameter)=>
{
  // statement 
}

*/

let substraction=(a:number,b:number) =>

{
    console.log(a-b)
}
substraction(50,30)


// Anonymous function==> it is function defined without a name 
// You usually use it: inside variables  

//  Example 1: Basic Syntax
let x = function()
{
   console.log("hello")
}    
x()

//  Example 2: With parameters

let b = function(i:number)
{
   console.log(i*i)
}    
b(10)


// function with parameter as a function 

function mainfunction (innerfunction: (j:number,k:number)=>number)
{
   let result = innerfunction(5, 10);
     console.log("Result:", result);

}
mainfunction(function(j: number, k: number) {
  return j + k;
});