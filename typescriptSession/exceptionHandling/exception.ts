// Exception-Handling:- Handle the exception

// try..catch..finally=> when there is an exception and if u want to handle it and continue the execution we use this
// throw=> when there is no exception but the uset intentionally want to fail the program by throwing the exception


let input:any;

/*
// step 1
console.log(input.toLowerCase());  // we will get TypeError: Cannot read properties of undefined (reading 'toLowerCase') => bcz there is no char to convert

// now step 1 will fail we will continue 2nd step using try catch block 
console.log("execution completed");

*/

// lets use try catch 

try{
    console.log(input.toLowerCase());
}
catch(error){
   console.log("There is a problem in input.toLowerCase() method")
}
finally{                 // its block execute each time whether there is exception or not
console.log("execution completed")

}

/*
 op==> catch block catch the exception and after that next block executed
 There is a problem in input.toLowerCase() method
 execution completed
*/
