// conditional statements==> Statements (line of code) along with conditions

// 1. if-else==>  Executes one block if true, another if false based on condition
// 2. switch case==> used to choose one option among multiple

function finalgrades(percentage:number)
{
  if (percentage>=90)
  {
    console.log("You got a grade A")

  {
    if (percentage>=95)
    {
        console.log("You got gold medal")
    }
    else
    {
        console.log("You got silver medal")
    }
  }
}
  else if (percentage <95 && percentage>=80)
  {
    console.log("You got a grade B")
  }
  else if (percentage <80 && percentage>=60)
  {
    console.log("You got a grade c")
  }
  else if (percentage <60 && percentage>=35)
  {
    console.log("You got a grade D")
  }
else
    {
    console.log("You are failed")

    }
}
finalgrades(55)


// 2. switch case- switch statement is used to execute one block of code from multiple options based on the value of a variable.

/* syntax-

switch (value)
{
  case value1: 
             // block of code
             break;
  case value2: 
             // block of code
             break; 
  case value3: 
             // block of code
             break;  
  default: 
             // block of code when expression doesnt match any case
                                       
}
*/
function swicthcase(envname:string)  // will take variable when user call in function
{
 switch(envname)  // passing variable from function 
 {
   case "testserver":
                   console.log("Running test server")
                   break;
  case "prodserver":
                   console.log("Running prod server")
                   break;
  case "tempserver":
                   console.log("Running temp server")
                   break; 
  case "webserver":
                   console.log("Running web server")
                   break; 
  default:
    console.log("No server found")                                                 
 }
}
swicthcase("webserver")
