/* Variable declaration is all about declaring the nature of data while storing
// In js we store data using 3 variable

1. Var (Avoid in modern js)
2. Let
3. Const

Initializing
Reassignment
Re-declaration
Scope

*/

// 1. Initialization= adding value at the time of declaration

// const a=10;   // for const it is mandatory to initialize at the biginning
// let b;  //can be initialize later
var c=12;  //can be initialize later

// 2. Reassignment- changing the value of variable after it has been declared

// a=20;  // cannot reassign value to const variable 
// b=30;
c=40;


// 3. Redeclaration- using same variable to store different data
const a="Sam"  // you cannot redeclare if u are using a comst decleration
let b= "abhay"  // we will get error- when we redeclare the variable in the let we will get error(Cannot redeclare block-scoped variable 'b')  because we already declared variable b
var c= 50;  // redeclaration allowed using var 


// 4.  scope- scope is all about where we can use this data 

{
    const x=100;
    let y=200
    var z=300;

    console.log(x)
    console.log(y)
    console.log(z)
}
   // console.log(x)  // constant variable is block- scoped; cannot access outside the block
   // console.log(y)  // let variable is block- scoped; cannot access outside the block
    console.log(z)  // var is function- scoped; can access outside the block












