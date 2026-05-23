// operators are nothing but special character used to perform operations

 // THERE ARE 5 OPERATORS IS TS

 // 1. Arithmetic operator==> used for mathematical operations(+ , - , * , / , %, ++ ,--)
 // 2. Assignment operators==> used to assign value to variable (=,+=,-=,*=,/=)
 // 3. Comparison operators==> use to compare two different value (==,===,!=, >, <, >=, <=)
 // 4. Logical operator==> used to build logic  by combining multiple conditions (&&, ||, !)
 // 5. Ternary operators==> used to perform conditional operatons(?)  /// it is short form for the if else


let a:number=10
let b:number=20

console.log("Addition",(a+b));  //Addition
console.log("Substraction",(a-b));  //Substraction
console.log("Multiply",(a*b));  //Multiply
console.log("Division",(a/b));  //Division
console.log("Modulus",(a%b));  //Modulus- gives reminder after division

// ++a==> pre-increment (increase the value first); a++ (execute the value with old value and then increase by 1)
console.log(++a) // pre-increment
console.log(a)

console.log(b++) // post-increment
console.log(b)   

// --a==> pre-decrement (decrease the value first); a-- (execute the value with old value and then decrease by 1)
console.log(--a) // pre-decrement
console.log(a)

console.log(b--) // post-decrement
console.log(b)

// 2. Assignment==> used to assign value to the variable 

let c:number=10;
console.log("Simple assignment",c)

// Addition assignment==> +=
console.log(c+=10);  // its quivalent to c=c+10


// substraction assignment==> -=
console.log(c-=10);  // its quivalent to c=c-10


// multiply assignment==> *=
console.log(c*=10);  // its quivalent to c=c*10


// division assignment==> /=
console.log(c/=2);  // its quivalent to c=c/2


// modulus assignment==> %=
console.log(c%=2);  // its quivalent to c=c%10


//3. Comparison operator==> used to compare two different values

/*
== → Checks if two values are equal 

=== → Checks if two values are equal and of same type (strict equality)

!= → Checks if two values are not equal -- return true if they are not equal

> → Checks if left value is greater than right value

< → Checks if left value is less than right value

>= → Checks if left value is greater than or equal to right value

<= → Checks if left value is less than or equal to right value

*/
let x:number=10;
let y:number=20
let z:string="10"
let xy:any="10"

console.log("Equality operator: ",x==xy); // comapre the value only so it will true
// console.log("Strict Equality operator: ", x === z); // comapre the value and datatype  ==> it will not allow bcz TypeScript already knows this will always be false, so it warns you.
console.log("InEquality operator: ",(x!=y)); // comapre the value
console.log("Greater than operator: ",(x>y));  // false
console.log("less than operator: ",(x<y))  // true
console.log("Greater than or equal to operator: ",(x>=y));  // false
console.log("less than or equal to operator: ",(x<=y))  // true



// 4. Logical operators==> used to build logic by combining multiple conditions (&&,||,!)
// && ==> it is logical AND operator (It return true if both operands are true, otherwise false )
// || ==> it is logical OR operator (It return true if atleast one of the operands are true, otherwise false )
// ! ==> it is logical NOT operator (It return true if operands is false, and false if operands s true )

let i:number=10;
let j:number=20;
let k:number=30;

console.log("And operator &&: ", (i<j && j<k))  // true and true= true
console.log("OR operator ||: ", (i<j && j>k))  // true and false= true
console.log("Not operator !: ", !(i>j))  // false = true and true=false  it reverse the value

//5. Ternary operator : used to perform conditional operatons(?)  /// it is short form for the if else

    //syntax::: condition ? expression1 : expression2 
    // if condition is true expression 1 evaluated and resturned ; otherwis expression2 evaluated and returned

function agevalidation(age:number)  
{
    if (age>=18)
    {
        console.log("Eligible for vote")
    }
    else
    {
        console.log("Not Eligible for vote")

    }
} 
agevalidation(18)

// same code we can write using ternary operator 
let age:number=15
let eligiblevote= (age>=18)? "eligible to vote" : "not eligible to vote";
console.log("Eligibility for vote: ", eligiblevote)



