// in this code it will never fail but intentially we will fail this using throw exception

let age:number=14;

if (age<18)
{
    throw new Error("you are not eligible for vote")
    //console.log("Not eligible for vote")
}
else{
    console.log("Eligible for vote")
}


// when age is less than 18 we are failing the code 
// o/p==>     throw new Error("you are not eligible for vote")
