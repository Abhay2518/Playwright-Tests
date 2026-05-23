export{};
// String : it is collection of characters, in TS we can use '' , " ", `` to declare string

let firstname:string= "john"
let lastname:string= "doe"
let fullname:string= `${firstname} ${lastname}` 
console.log(fullname)


// storing string in a variable
console.log("1. storing string in a variable ")

let originalstring:string= "username: Admin | password: Admin123"
console.log(originalstring)

// calculate total number of character in the string ==> stringname.length

console.log("2. calculate total number of character in the string ==> stringname.length")

let stringLength:number= originalstring.length;
console.log("Length of string is: ",stringLength)

// get the sp. character from the string at specific index==> string.charAt(index)

console.log("3. get the sp. character from the string at specific index==> string.charAt(index)")

let charAtIndex5= originalstring.charAt(5)   // our string is= "username: Admin | password: Admin123" , so output is ==> a
let charAtIndex6= originalstring.charAt(6)   // m

console.log("Char available at index 5 is: ",charAtIndex5)
console.log("Char available at index 5 is: ",charAtIndex6)


// reverse the string

console.log("4. reverse the string")

let name:string=" Abhay Mate 123 "

let reverseString:string=""

for (let i=name.length-1; i >=0 ; i--)
{
    reverseString= reverseString + name.charAt(i)   // first Y will store in reversString then A like that all will store in reverse order 
}
console.log(reverseString)

// REMOVE UNWANTED SPACES FROM STRING==> stringname.trim()

console.log("5. REMOVE UNWANTED SPACES FROM STRING")

let trimmedString:string= name.trim();
console.log(trimmedString)


// REMOVE all  SPACES FROM STRING==> stringname.replace(/\s/g,'');

/*
\s → means space
g → means all spaces
'' means replace with nothing (remove it)
*/


console.log("6. REMOVE all SPACES FROM STRING")

let removeallSpaces:string= name.replace(/\s/g,'')   
console.log(removeallSpaces)

// replace char with other character
let replaceValue:string= name.replace(/[Ay]/g,'Z')   
console.log(replaceValue)

// remove string and kept number only

let removeChar:string= name.replace(/[A-z a-z]/g,'')   
console.log(removeChar)

// remove number
let removenumber= name.replace(/[0-9]/g, '');
console.log(removenumber)

// convert string to lowercase ==> stringname.toLowerCase();

console.log("7. convert string to lowercase ")

let convertToLower:string= name.toLowerCase();
console.log("convert string to lowercase: ", convertToLower)

// convert string to lowercase ==> stringname.toLowerCase();

console.log("8. convert string to uppercase ")

let convertToUpper:string= name.toUpperCase();
console.log("convert string to uppercase: ",convertToUpper)

// get a specific part of a string==> stringname.substring(startindex, Endindex);


console.log("9. get a specific part of a string")

// let name:string=" Abhay Mate 123 "

let specificString = name.substring(2,8)
console.log("Specific string: ", specificString)


// extract the specific part of string from dynamic text (we specify bountry so whaterver text change that will print)
// stringname.split(referencechar)

console.log("10. extract the specific part of string from dynamic text")

let details:string= "Username: Admin | Password: admin123"
let parts:string[]= details.split(" ")           // given space between " " that means “Break the string wherever there is a space”
    console.log(parts)                  

 /* o/p==> it will show all parts of string
  
 [ 'Username:', 'Admin', '|', 'Password:', 'admin123' ]

Index	Value
0	  Username:
1	  Admin
2	
3	  Password:
4	  admin123

*/

console.log("Extracted username: ", parts[1])
console.log("Extracted password: ", parts[4])


// compare 2 different strings

console.log("11. compare 2 different strings ")

// 13. Compare two different strings.

// == (loose equality) ==> compares the values of the strings and returns true if they are equal, otherwise false.

// === (strict equality) ==> compares both the values and the types of the strings and returns true if they are equal, otherwise false.

// includes() method is used to check if a string contains a specific substring. It returns true if the substring is found, otherwise false.

// startsWith() method is used to check if a string starts with a specific substring. It returns true if the string starts with the substring, otherwise false.

// endsWith() method is used to check if a string end with sp substrich (T/F)

let string1:string="100"
let number1:number=10

// console.log(string1==number1) // o/p is true (loose equality)
// console.log(string1===number1) // o/p is false (strict equality)

let string2:string= "Hello world"
console.log(string2.includes("world"))  // true

console.log(string2.startsWith("He"))  // true
console.log(string2.endsWith("rld"))  // true


// convert other datatype to string

console.log("14. convert other datatype to string")

let stdCode:number= 144;
let phno:number= 4251364

// convert stdcode to string 

let code:string= String(stdCode)

console.log(code + phno)        // now it will not add stdcode with ph no bcpz we conver stdcode to string (also ph no will be string bcz if one string data with + with other data that will string)


// convert string to other datatype

let accbal:string= "15.154"

let bal:number= parseFloat(accbal)

console.log(bal>=10);

//  To join 2 string we use  concat()
console.log("15. To join 2 string we use concat")
let a = "Hello";
let b = "World";

console.log(a.concat(" ", b)); // Hello World

// join 3 string 

let str1 = "Hello";
let str2 = "Abhay";
let str3 = "Mate";

let result = str1.concat(" ", str2, " ", str3);

console.log(result);





