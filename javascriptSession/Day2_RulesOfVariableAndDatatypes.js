// Rules of variable in javascript

// Storing datatype in js

let EmpName= "Abhay";

// Rules--

// 1. Variable name must not be reserved keywords

// let const="India";    // it has 2 declaration type instead const we need to give other var

// 2. Variable name must not be literals (true/false/null/undefined)
// let true= "Hello"

//3. variable name must not start with number

// let 2empname= "John"

// 4. variable name must not contain special character (except $,_)

// let aba@l=457;

// 5. variable name must not contain whitespace

// let emp name= "Sarthak"


// 6. variable should unique value

 /*
let EmpName="sam"
 console.log(EmpName);
*/

// ---------------------------------------

// STANDARDS TO BE FOLLOWED

// 1. Variable names should be meaningful and self_exaplanatory

let n= 5475;  // instead we can write:  let carnumber= 5475

// Regular variable /method/functions: let empName="Abhay";    //camel casing==> start with small letter and every next letter will be uppercase without space

// constant variable" const PI: 3.14 // all uppercase without underscore

// class names: class EmployeeDetails {}   // pascal casing ==> every word start with capital letter



// --------------------- DATATYPES in js ------------------------------------------------------------
/* 
 1. primitive datatype (immutable)- 
 - Primitive types store single, 
 - simple values and are immutable (their value cannot be changed once assigned).

 example- 
 let age= 20;
    age= 30;  it look like we modified the variable value but internally new age varaible is creayed by js which taking age 30 wth new space(i,e original variable remain as it is)


 2. Non primitive datatype (mutable- Object, array, function)
- It can hold multiple values
- They are mutable and their value can be changed
 
exmpale- Array

let oddnumber= [1,3,5]  // if we replace 3 with 4 that is done in same array with same memory location

*/



// 1. Primitive- number, string, boolean, undefined, null, symbol

// 1. number==> it is datatype to store number, with decimals
let num1=10;
let num2=10.25;
console.log(typeof num1)
console.log(typeof num2)

// 2. string==> datatype to store text value

let emp="Sanket"
let location="pune"
let company="google"
console.log(typeof emp)
console.log(typeof location)
console.log(typeof company)
console.log("employee name is " + emp + " employee location is "+location)
console.log(`employee name is ${emp} employee location is ${location}`)

// 3. boolean==> datatype which store true or false values

let x=10;
let y= 20;
let z= x>y;

console.log(typeof z)

// 4. undefined==> datatype where the variable is declared but not assigned any value 

let p;
console.log(typeof p)

// 5. null==>   NULL represnt that the varible is declared and assigned null or empty value

let salary=15000;
salary= null;
console.log(salary)


// 6. symbbol==> represent unique hidden indentifier


//--------------------------- Non premitive datatyep-------------------------

// 1. object==> datatype that represent a collection of key-value pairs within the curly braces

let person={

    name:"Amar",
    empId:4545,
    visastatus: true,
    address:
    {
        city:"pune",
        state:"maharashtra",
        zip:412105

    }
}
// print the data
console.log(person.name)   // one way to print object
console.log(person.address["zip"])   // another way to print object

// copy object in diff variable
let person2 = person;

// change value 
person2.name = "Ravi";

console.log(person.name);
console.log(person2.name);

/*
Step by step:

person2 = person

JavaScript does not copy the object

It copies the reference (memory address)

So both variables point to the same object.

*/


// 2. Array -- it represnt list of values

let fruits=["Apple","Banana","Kiwi","pineapple","grapes"]
let prices=[70,80,90,55,65]
let fruitandprices=["Apple",150,"Mango",250,"grapes",180]

console.log(fruits[0])


// 3. function==> represnt block of code and collection of statements to complete particular task

function add(a,b){
  return a+b;
}

let newvar = add;
console.log(newvar(2,3));

// output= 5
/*
Explanation:

newvar stores the reference of function add

So newvar(2,3) works like add(2,3)

*/ 

// 4. set==> set represent collection of unique value

let employeeId= new Set();
employeeId.add(1122);
employeeId.add(7584);
employeeId.add(1122);   // this will skip as its duplicate

console.log(employeeId)  // only unique value will print as it store only unique

// 5. Map==> map represent collection of key-value

let empData= new Map();
empData.set("name", "Amar")
empData.set("age", 25);
empData.set("city", "Pune");

console.log(empData)
// to print sp data in map
console.log(empData.get("age"))

 
// 6. Date==> Date represent sp point in time 

let currentdate= new Date();
// get current date
console.log(currentdate)
// get current year
console.log(currentdate.getFullYear());
// get current month 
console.log(currentdate.getMonth()+1)  // month are from 0 to 11 so we need to add +1 to get current month
// get current hour
console.log(currentdate.getHours())

// get current minutes
console.log(currentdate.getMinutes())

// get current seconds
console.log(currentdate.getSeconds())



// 6. symbol==> represent unique identifier   (only one object we can hide thats why we called unique)

// now to hide city object in personinfo we use symbol()

let livingcity=Symbol();  // symbol is special datatype

let personinfo={
    name:"jitu",
    age:55,
    [livingcity]:"pune",    // apply square bracke to city obj and use symbol variable here
    mobile:"vivo"

}

console.log(personinfo)

// op--> { name: 'jitu', age: 55, mobile: 'vivo', [Symbol()]: 'pune' }