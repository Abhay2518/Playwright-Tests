// loop statement==> it execute same statement multiple times

/* 
1. For loop==> when we know total no of iteration to be executed before 
2. while loop==>  when we dont know total no of iteration to be executed before 
*/

/* for loop

syntax::::
for (condition to start; condition to end; interval)
{
  statement;
}

*/

for (let i:number=1 ; i<=5 ;i++)
{
    console.log("Hi Abhay")
}


/* while loop

syntax:::

while (condition)
{
  statement;
}

*/

// print number 1 to 10
let i:number=1;

while(i<=5)
{
    console.log("playwright")
    i++;                             // increase the i by one so next time i will be 2 if didint mention infinite loop will start
}

// print even number from 1 to 20 

let j:number=2;

while(j<=20)
{
    console.log(j)
    j+=2;
}

// Reverse (10 to 1)

let z=10;
while (z>=1)
{
        console.log(z)
        z=z-1;
}

// while loop with break on sp condition
let p = 1;

while(p <= 10){
  if(p === 5){
    break;
  }
  console.log(p);
  p++;
}


// special case of loops

// 1. for .. of loop==> used to iterate array element

// 2. for .. in loop ==> used to iterate object properties
// 3. do.. while loop==> used to execute statements at lease once even condition is false 

// 1. for of loop
/* syntax==> 

for (let value of array) {
  // code
}
  */

let fruit:string[]=["Apple","kiwi","orange","pineapple"]

console.log(" using normal for loop ")

for (let i=0; i<fruit.length;i++)   // we have taken i=0 bcz first element in array is at 0th position
{
    console.log(fruit[i])

}

console.log(" using for of loop ")

for (let refvar of fruit)
{
    console.log(refvar)
}

// 2. for in loop
/*
for (let value of array) {
  // code
}

*/


interface empDetails {
empId: number ,
empName: string,
havingVisa: boolean,
address: {
city: string,
zipCode: number,
state: string,
country: string
}
}
let empinfo:empDetails = {                        //you created an interface,and using it for your object.
empId: 101,
empName: "John Doe",
havingVisa: true,
address: {
city: "New York",
zipCode: 10001,
state: "NY",
country: "USA"
}
};

console.log("============================= for in loop================================= ")


for (let key in empinfo)
{
    //console.log(key,empinfo[key])
    // or
    console.log(empinfo [key as keyof empDetails])

}

console.log("============================= do while loop================================= ")

// 3. do....while loop--- condition check at the end so in this our loop executes atlease once

/*
do
{
 statement
}
while (condition)

*/

let q = 10;

do
{
  console.log(q);
} 
while (q<5)    // 👉 Even though condition is false, it runs once


// example 2

let xyz = 1;

do 
{
  console.log(xyz);    // xyz=1
  xyz++;               // xyz=2 
} 
while(xyz <= 5);           /// xyz=2 which is <=5 so loop run again till it get equal to 5