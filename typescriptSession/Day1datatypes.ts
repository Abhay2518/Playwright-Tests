// Lecture 9 march------------------------------------

/* In TypeScript, data types define what kind of value a variable can hold.TypeScript extends JavaScript by adding
static typing, which helps catch errors at compile time.
Data types in TypeScript are categorized into:

1. Primitive Data Types
2. Non-Primitive (Reference) Data Types

PRIMITIVE DATA TYPES
✓ Primitive data types store single, immutable values.
✓ They are stored by value, not by reference.
*/

/* 1. number
✓ Represents numeric values (integers & decimals)
✓ No separate int, float, or double like Java
✓ Stored directly in memory
✓ Supports arithmetic operations

*/


let marks: number = 98;
let percentage: number = 99.9;
console.log("Marks: ", marks);
console.log("Percentage: ", percentage);

/*
2. string
✓ Represents text data
✓ Can be written using:
➢ Double quotes
➢ Single quotes
➢ Backticks (template literals)

✓ Strings are immutable
✓ Backticks allow string interpolation

*/
let name1: string = "Bharath"; //double quotes
let name2: string = 'Bharath'; //single quotes
let name3: string = `Bharath`; //backticks
console.log("Name1: ", name1);
console.log("Name2: ", name2);
console.log("Name3: ", name3);

/*
3. boolean
✓ Represents true or false. (result of condition)
✓ Commonly used in conditions & validations

*/
let visaStatus: boolean = true;
let isGraduated: boolean = false;
console.log("Visa Status: ", visaStatus);
console.log("Is Graduated: ", isGraduated);
/*
Union Types (|)
✓ Allows a variable to store multiple data types
✓ Type-safe alternative to any
*/
let empAddress: string | number | boolean;
empAddress = "Bangalore";
empAddress = 560068;
console.log("Employee Address: ", empAddress);

/*
4. undefined
✓ Variable is declared but not assigned
✓ undefined represents a variable that is declared but not assigned with any value.
✓ Explicitly typed in TypeScript

*/
let empSalary: undefined | number;
empSalary = 60000;
console.log("Employee Salary: ", empSalary);

/*
5. null
✓ Represents intentional absence of a value
✓ Often used to reset or clear values
✓ null and undefined are different
*/

let empRole: null | string;
empRole = null;
empRole = "Developer";
console.log("Employee Role: ", empRole);

/*
6. symbol
✓ Introduced in ES6
✓ Used to create unique identifiers
✓ Mostly used in advanced scenarios

*/
const countryOfOrigin = Symbol();
interface Product {
productName: string;
ProductPrice: number;
[countryOfOrigin]: string;
eligibleForReturn: boolean;
}
let productDetails: Product = {
productName: 'OnePlus 12',
ProductPrice: 60000,
[countryOfOrigin]: 'China',
eligibleForReturn: false
}

console.log(productDetails);


/*
NON-PRIMITIVE DATA TYPES (REFERENCE TYPES)
Non-primitive data types are complex data structures used to store multiple values or reusable logic.
✓ Stored by reference (memory address, not actual value)
✓ Mutable – values can be changed after creation
✓ Useful for representing real-world entities and collections
✓ When you assign a non-primitive value to another variable, both variables point to the same memory
location.

*/

/*
1. array
An array represents a collection of values stored in a single variable.
Important Characteristics:
• Arrays are ordered collections.
• Index starts from zero (zero-based index).
• Arrays can store multiple values of the same type or different types.
Types of Arrays:
a) Single-Type Array
All elements must be of the same data type.

*/

// Example:
let fruits: string[] = ["Apple", "Banana", "Mango", "Orange"];
console.log("Fruits: ", fruits);
// This ensures type safety and prevents invalid data from being stored.


// b) Union-Type Array
// Allows storing multiple data types using the union operator (|).
// Example:

let fruitDetails: (string | number)[] = ["Apple", 100, "Banana", 40, "Mango", 120];

/*
2. object
An object represents a collection of key–value pairs used to group related data.
Characteristics:
• Each key has an associated value.
• Objects are reference types and mutable.
• Type safety is achieved using interface or type.
Example using interface:*/


//  In TypeScript, we create an interface to define the structure (shape) of an object.

// It tells TypeScript what properties an object must have and what their types are.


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
let empinfo:empDetails = {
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
console.log("Employee Details: ", empinfo.empName);
console.log("Employee Address: ", empinfo.address.city);


/* 3. tuple
A tuple is a fixed-size array where each element has a specific data type and position.
Characteristics:
• Fixed length.
• Order matters.
• Each index has a predefined data type.
Example:
*/ 

let address : [string,string,number] = [ "221B Baker Street", "London", 560068] ;
console.log("Address: ", address);


/* 4. function
A function is a reusable block of code that performs a specific task.
Rules in TypeScript:
• Parameter types must be defined.
• Return type must be specified.
• TypeScript enforces return type correctness.

*/
// Example:

function launchTheApplication(browserName: string , url:string):void {
console.log("Launch the browser: " + browserName);
console.log("Navigate to URL: " + url);
console.log("Application launched successfully!");
}
function sumOfNumbers(num1: number, num2: number): number {
let num3:number = num1 + num2;
return num3;
}
function getFullName(firstName: string, lastName: string): string {
let fullname:string = firstName +" "+ lastName;
return fullname;
}
launchTheApplication("Chrome", "www.example.com");
console.log("Sum of Numbers: ", sumOfNumbers(10, 20));
console.log("Full Name: ", getFullName("Bharath", "Reddy"));

/*

5. Map
A Map is a collection of key–value pairs similar to objects but more flexible.
Characteristics:
• Keys can be of any data type.
• Maintains insertion order.
• Better performance for frequent additions and deletions.
Example:
*/

let employeeMap:Map<string,string> = new Map();
employeeMap.set("empId", "101");
employeeMap.set("empName", "John Doe");
employeeMap.set("havingVisa", "true");
employeeMap.set("empName", "Bharath");
employeeMap.delete("havingVisa"); //deleting key havingVisa
console.log("Employee Map: ", employeeMap);

/* 
6. Set
A Set represents a collection of unique values.
Characteristics:
• Duplicate values are not allowed.
• Automatically removes duplicates.
• Faster lookup compared to arrays.
Example:
*/

let uniqueNumbers :Set<number> = new Set();
uniqueNumbers.add(10);
uniqueNumbers.add(20);
uniqueNumbers.add(30);
uniqueNumbers.add(20); //duplicate value, will not be added
uniqueNumbers.delete(10); //deleting value 10
console.log(uniqueNumbers.size)//getting size of the set
console.log(uniqueNumbers);

/*
7. any
The any type allows a variable to store any data type.
Example:
*/
let randomValue: any;
randomValue = 100;
console.log("Random Value (number): ", randomValue);
randomValue = "Hello World";
console.log("Random Value (string): ", randomValue);
randomValue = true;
console.log("Random Value (boolean): ", randomValue);

/*Disadvantages:
• Disables TypeScript type checking.
• Errors are caught only at runtime.
• Loses the benefits of static typing.
Recommendation:
• Avoid using any.
• Prefer union types or unknown instead.
*/