// jumping statement ==> used to jump the control from one point to another point in the program 
//there are 2 jumping statements 

// 1. break==> break the entire loop

// 2. continue ==> it skip the current iteration


// 1. break

console.log("==============break statement=================")

for (let i=1; i<=10 ; i++)
{
    if (i==5)
    {
        break;  // it break loop here if i == 5
        // if we write any statement after break that will not execute 
    }
    console.log(i)
}

console.log("==============continue statement=================")

// continue

for (let i=1; i<=10 ; i++)
{
    if (i==5)
    {
        continue;  // it will skip only this iteration so 5 will skip
    }
    console.log(i)
}

